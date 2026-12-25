import type { Faq } from "@/lib/site";

export function FaqList({ items, id = "faq" }: { items: Faq[]; id?: string }) {
  return (
    <div className="faq-list" id={id}>
      {items.map((item, index) => (
        <details className="faq-item" key={item.q} open={index === 0}>
          <summary>
            <span className="faq-question">{item.q}</span>
            <span className="faq-plus" aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p>{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
