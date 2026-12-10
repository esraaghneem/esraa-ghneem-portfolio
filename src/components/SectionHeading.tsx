import Reveal from "./Reveal";

type Props = { title: string; intro?: string };

export default function SectionHeading({ title, intro }: Props) {
  return (
    <Reveal className="mb-14 max-w-2xl">
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}
