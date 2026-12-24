// Cuts the silent campaign films in public/films from the photos in public/campaign (macOS).
//   swiftc -O scripts/make-films.swift -o /tmp/make-films && /tmp/make-films public/campaign public/films
// Each film is three black and white shots with a slow camera and a palm shadow drifting over the set.
// The grain is added on the page, which keeps the files small.
import AVFoundation
import CoreImage
import CoreImage.CIFilterBuiltins
import Foundation

let args = CommandLine.arguments
let ctx = CIContext()
let fps: Int32 = 24
let shotSeconds = 3.2

struct Shot { let from: CGRect; let to: CGRect } // top-left origin, in photo pixels
// Framing by centre and width; the height follows from the film's shape.
func frame(_ cx: Double, _ cy: Double, _ w: Double, _ aspect: Double) -> CGRect {
  let h = w / aspect
  return CGRect(x: cx - w / 2, y: cy - h / 2, width: w, height: h)
}

// A palm frond, drawn once and moved per frame.
func palm(_ size: Int) -> CIImage {
  let c = CGContext(data: nil, width: size, height: size, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceGray(), bitmapInfo: 0)!
  c.setFillColor(gray: 1, alpha: 1)
  c.fill(CGRect(x: 0, y: 0, width: size, height: size))
  c.setStrokeColor(gray: 0, alpha: 1)
  c.setLineCap(.round)
  let s = Double(size)
  for f in 0..<5 {
    let base = Double(f) * 0.42 - 0.2
    var x = s * 0.02, y = s * 0.98, a = -base - 0.1
    for i in 0..<60 {
      let t = Double(i) / 60
      let nx = x + cos(a) * s * 0.019, ny = y + sin(a) * s * 0.019
      c.setLineWidth(s * 0.006 * (1 - t * 0.7))
      c.move(to: CGPoint(x: x, y: y)); c.addLine(to: CGPoint(x: nx, y: ny)); c.strokePath()
      if i > 6 {
        let len = s * 0.2 * sin(.pi * min(1, t * 1.05 + 0.05))
        for side in [-1.0, 1.0] {
          let la = a + side * 0.75
          c.setLineWidth(s * 0.008)
          c.move(to: CGPoint(x: nx, y: ny))
          c.addQuadCurve(to: CGPoint(x: nx + cos(la) * len, y: ny + sin(la) * len - len * 0.18), control: CGPoint(x: nx + cos(la) * len * 0.5, y: ny + sin(la) * len * 0.5))
          c.strokePath()
        }
      }
      x = nx; y = ny; a -= 0.012
    }
  }
  return CIImage(cgImage: c.makeImage()!).clampedToExtent().applyingGaussianBlur(sigma: s * 0.005)
}
let shade = palm(1400)

func render(_ name: String, _ photo: CIImage, _ W: Int, _ H: Int, _ shots: [Shot], _ bitrate: Int, _ out: URL) throws {
  // Written in the temp folder first: the writer leaves scratch files next to its output.
  let tmp = FileManager.default.temporaryDirectory.appendingPathComponent("\(UUID().uuidString).mp4")
  let writer = try AVAssetWriter(outputURL: tmp, fileType: .mp4)
  writer.shouldOptimizeForNetworkUse = true
  let input = AVAssetWriterInput(mediaType: .video, outputSettings: [
    AVVideoCodecKey: AVVideoCodecType.h264, AVVideoWidthKey: W, AVVideoHeightKey: H,
    AVVideoCompressionPropertiesKey: [AVVideoAverageBitRateKey: bitrate, AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel, AVVideoMaxKeyFrameIntervalKey: 48],
  ])
  let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA, kCVPixelBufferWidthKey as String: W, kCVPixelBufferHeightKey as String: H,
  ])
  writer.add(input)
  writer.startWriting()
  writer.startSession(atSourceTime: .zero)
  let PH = photo.extent.height
  let per = Int(shotSeconds * Double(fps))
  let bounds = CGRect(x: 0, y: 0, width: W, height: H)
  for n in 0..<(per * shots.count) {
    let shot = shots[n / per]
    let t = Double(n % per) / Double(per)
    let sec = Double(n) / Double(fps)
    func mix(_ a: CGFloat, _ b: CGFloat) -> CGFloat { a + (b - a) * t }
    // Slow camera with a little hand-held drift.
    let w = mix(shot.from.width, shot.to.width)
    let h = w * CGFloat(H) / CGFloat(W)
    var x = mix(shot.from.midX, shot.to.midX) - w / 2 + sin(sec * 1.7) * w * 0.0018
    var y = mix(shot.from.midY, shot.to.midY) - h / 2 + sin(sec * 2.3 + 1) * w * 0.0014
    x = max(0, min(x, photo.extent.width - w)); y = max(0, min(y, PH - h))
    let k = CGFloat(W) / w
    var img = photo.clampedToExtent()
      .transformed(by: CGAffineTransform(translationX: -x, y: -(PH - y - h)))
      .transformed(by: CGAffineTransform(scaleX: k, y: k), highQualityDownsample: true)
    // Black and white, weighted so that blue pairs keep their detail.
    let mono = CIFilter.colorMatrix(); mono.inputImage = img
    let mixv = CIVector(x: 0.22, y: 0.43, z: 0.35, w: 0)
    mono.rVector = mixv; mono.gVector = mixv; mono.bVector = mixv
    let tone = CIFilter.colorControls(); tone.inputImage = mono.outputImage; tone.saturation = 0; tone.brightness = -0.05; tone.contrast = 1.22; img = tone.outputImage!
    // Palm shadow, swaying.
    let sc = CGFloat(max(W, H)) / 1400 * 1.25
    let sway = sin(sec * 2 * .pi / 6.4) * 0.045
    let sh = shade
      .transformed(by: CGAffineTransform(translationX: 0, y: -1400))
      .transformed(by: CGAffineTransform(rotationAngle: sway))
      .transformed(by: CGAffineTransform(scaleX: sc, y: sc))
      .transformed(by: CGAffineTransform(translationX: -CGFloat(W) * 0.02, y: CGFloat(H) * 1.12))
    let lift = CIFilter.colorPolynomial(); lift.inputImage = sh
    let v = CIVector(x: 0.5, y: 0.5, z: 0, w: 0)
    lift.redCoefficients = v; lift.greenCoefficients = v; lift.blueCoefficients = v
    let mul = CIFilter.multiplyCompositing(); mul.inputImage = lift.outputImage; mul.backgroundImage = img; img = mul.outputImage!
    // Darker floor, so white type stays readable.
    let g = CIFilter.linearGradient()
    g.point0 = CGPoint(x: 0, y: 0); g.point1 = CGPoint(x: 0, y: Double(H) * 0.5)
    g.color0 = CIColor(red: 0, green: 0, blue: 0, alpha: 0.72); g.color1 = CIColor(red: 0, green: 0, blue: 0, alpha: 0)
    img = g.outputImage!.composited(over: img).cropped(to: bounds)
    while !input.isReadyForMoreMediaData { usleep(1000) }
    var pb: CVPixelBuffer?
    CVPixelBufferPoolCreatePixelBuffer(nil, adaptor.pixelBufferPool!, &pb)
    ctx.render(img, to: pb!, bounds: bounds, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    adaptor.append(pb!, withPresentationTime: CMTime(value: CMTimeValue(n), timescale: fps))
    if n == 0 {
      try ctx.writeJPEGRepresentation(of: img, to: out.deletingPathExtension().appendingPathExtension("jpg"), colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!, options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: 0.55])
    }
  }
  input.markAsFinished()
  let done = DispatchSemaphore(value: 0)
  writer.finishWriting { done.signal() }
  done.wait()
  if writer.status != .completed { print("failed: \(name) \(String(describing: writer.error))"); exit(1) }
  try? FileManager.default.removeItem(at: out)
  try FileManager.default.moveItem(at: tmp, to: out)
  print(out.lastPathComponent)
}

let outDir = URL(fileURLWithPath: args[2])
try FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
let films = [("new-balance-1000", "hero-new-balance-1000"), ("gel-kayano-14", "banner-gel-kayano-14"), ("campus-00s", "banner-adidas-campus")]
let wide = 1920.0 / 1080, tall = 720.0 / 1280
DispatchQueue.concurrentPerform(iterations: films.count * 2) { i in
  let (name, file) = films[i / 2]
  let photo = CIImage(contentsOf: URL(fileURLWithPath: args[1]).appendingPathComponent("\(file).webp"))!
  do {
    if i % 2 == 0 {
      try render(name, photo, 1920, 1080, [
        Shot(from: frame(707, 425, 1410, wide), to: frame(715, 420, 1270, wide)),
        Shot(from: frame(520, 380, 800, wide), to: frame(860, 400, 800, wide)),
        Shot(from: frame(930, 480, 820, wide), to: frame(560, 490, 780, wide)),
      ], 3_000_000, outDir.appendingPathComponent("\(name).mp4"))
    } else {
      try render(name, photo, 720, 1280, [
        Shot(from: frame(480, 425, 478, tall), to: frame(720, 425, 478, tall)),
        Shot(from: frame(820, 440, 400, tall), to: frame(960, 440, 420, tall)),
        Shot(from: frame(900, 425, 478, tall), to: frame(560, 425, 478, tall)),
      ], 1_500_000, outDir.appendingPathComponent("\(name)-tall.mp4"))
    }
  } catch { print("failed: \(name) \(error)"); exit(1) }
}
