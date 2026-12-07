type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeading({ id, eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 id={id} className="font-heading">{title}</h2>
      <p className="section-description">{description}</p>
    </header>
  );
}
