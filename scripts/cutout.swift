// Removes the background from a photo with Apple's Vision framework (macOS 14 or later).
// Used by make-cutouts.mjs: swift scripts/cutout.swift <output folder> <photo.png> [...]
import CoreImage
import Foundation
import Vision

let args = CommandLine.arguments
let context = CIContext()
var failed = false
for path in args.dropFirst(2) {
  let url = URL(fileURLWithPath: path)
  let handler = VNImageRequestHandler(url: url)
  let request = VNGenerateForegroundInstanceMaskRequest()
  do {
    try handler.perform([request])
    guard let result = request.results?.first else { print("no subject found: \(path)"); failed = true; continue }
    let buffer = try result.generateMaskedImage(ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: false)
    let out = URL(fileURLWithPath: args[1]).appendingPathComponent(url.lastPathComponent)
    try context.writePNGRepresentation(of: CIImage(cvPixelBuffer: buffer), to: out, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
  } catch { print("failed: \(path) \(error)"); failed = true }
}
exit(failed ? 1 : 0)
