import Link from "next/link";

// Use the visitor's task when several tools share the same everyday name.
// Ordinary links keep the choices in the HTML without loading other engines.
const groups: { name: string; tools: [string, string][] }[] = [
  {name: "Date calculations", tools: [
    ["date-calculator", "Add or subtract days"],
    ["date-difference-calculator", "Days between dates"],
    ["business-days-calculator", "Working days"],
    ["days-until-calculator", "Days until a date"],
  ]},
  {name: "Unix time", tools: [
    ["unix-timestamp-converter", "Timestamp to date"],
    ["date-to-timestamp", "Date to timestamp"],
  ]},
  {name: "Prime numbers", tools: [
    ["prime-checker", "Check one number"],
    ["prime-factorization", "Find prime factors"],
    ["prime-number-generator", "List primes"],
  ]},
  {name: "File size units", tools: [
    ["mb-to-gb", "MB to GB"],
    ["gb-to-mb", "GB to MB"],
    ["gb-to-gib", "GB to GiB"],
    ["data-storage-converter", "All storage units"],
  ]},
];
export function TaskLinks({id}: {id:string}) {
  const group = groups.find(g => g.tools.some(([slug]) => slug === id));
  if (!group) return null;
  return (
    <nav aria-label={group.name} className="task-links">
      {group.tools.map(([slug, label]) => slug === id
        ? <span key={slug} aria-current="page">{label}</span>
        : <Link key={slug} href={`/tools/${slug}`} prefetch={false}>{label}</Link>)}
    </nav>
  );
}
