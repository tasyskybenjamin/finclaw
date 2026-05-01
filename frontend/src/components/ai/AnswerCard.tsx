import type { ReactNode } from "react";

interface AnswerCardProps {
  title: string;
  children: ReactNode;
}

export function AnswerCard({ title, children }: AnswerCardProps) {
  return (
    <section className="result-card">
      <h4>{title}</h4>
      <p>{children}</p>
    </section>
  );
}
