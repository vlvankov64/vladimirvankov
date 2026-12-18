import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export type TextBlockProps = {
  /** Paragraphs, in order. */
  paragraphs: string[];
};

/** A band of running prose at reading measure. */
export function TextBlock({ paragraphs }: TextBlockProps) {
  return (
    <Section className="py-12 lg:py-20">
      <Container width="text">
        <div className="flex flex-col gap-5">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="leading-relaxed text-ink/75">
              {paragraph}
            </p>
          ))}
        </div>
      </Container>
    </Section>
  );
}
