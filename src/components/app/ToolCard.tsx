import Link from "next/link";

export interface CardData {
  id: string;
  name: string;
  description: string;
  categoryName?: string;
  isNew?: boolean;
}

export function ToolCard({ t, showCategory = false }: { t: CardData; showCategory?: boolean }) {
  return (
    <Link className="card" href={`/tools/${t.id}`}>
      {showCategory && t.categoryName ? <span className="card__cat">{t.categoryName.replace(" Tools", "")}</span> : null}
      <span className="card__name">{t.name}</span>
      <span className="card__desc">{t.description}</span>
      {t.isNew ? <span className="card__new">New</span> : null}
    </Link>
  );
}
