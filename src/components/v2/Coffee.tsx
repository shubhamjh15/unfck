import { CoffeeButton } from "@/components/brand/CoffeeButton";
import { CoffeeCup } from "@/components/brand/CoffeeCup";
import "@/app/v2/coffee.css";

/** The tip jar on the all-tools page: one paper card, one button. */
export function CoffeeCard({ total }: { total: number }) {
  return (
    <section className="tipjar" aria-labelledby="tipjar-h">
      <CoffeeCup className="tipjar__cup" />
      <div>
        <h2 id="tipjar-h">Saved you a subscription?</h2>
        <p>A coffee keeps all {total} tools free for everyone.</p>
      </div>
      <CoffeeButton className="tipjar__btn" />
    </section>
  );
}

/** The same ask, small, beside a tool's guide. */
export function CoffeeNote({ total }: { total: number }) {
  return (
    <aside className="tipnote" aria-label="Support UNFCK">
      <b>Saved you a subscription?</b>
      <p>A coffee keeps all {total} tools free.</p>
      <CoffeeButton size="sm" />
    </aside>
  );
}
