import { Doodle, type DoodleName } from "./Doodle";

export function Statement({ children, draw }: { children: string; draw: DoodleName }) {
  return (
    <section className="section statement grid" aria-label="About Snkrchoice">
      <p>{children}</p>
      <Doodle name={draw} />
    </section>
  );
}
