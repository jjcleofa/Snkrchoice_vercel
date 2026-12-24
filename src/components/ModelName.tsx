// Keeps hyphenated model names (Gel-Kayano, Gel-NYC) on one line.
export function ModelName({ children }: { children: string }) {
  return children.split(/(\S*-\S*)/).map((part, i) =>
    part.includes("-") ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
