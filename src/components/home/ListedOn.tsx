/**
 * "Listed on" strip: only directories where UNFCK actually has a public
 * listing. Add an entry when a submission goes live (see
 * unfck.site-audit/directories.md), never before.
 */
const LISTINGS: { name: string; href: string; badge?: { src: string; w: number; h: number } }[] = [
  { name: "Peerlist", href: "https://peerlist.io/shubhamjh175/project/unfck" },
  { name: "PeerPush", href: "https://peerpush.com/p/unfck" },
  { name: "Smol Launch", href: "https://smollaunch.com", badge: { src: "https://smollaunch.com/badges/featured-dark.svg", w: 150, h: 40 } },
  { name: "CapyLaunch", href: "https://capylaunch.com/tools/unfck", badge: { src: "https://capylaunch.com/badge.svg?site=716935f9-777d-4f71-a0a7-6d85a7c553af&theme=dark", w: 200, h: 48 } },
  { name: "ShipNLaunch", href: "https://www.shipnlaunch.com/", badge: { src: "https://www.shipnlaunch.com/badges/featured-dark.svg", w: 240, h: 56 } },
  { name: "ListBulb", href: "https://www.listbulb.com/tools/unfck", badge: { src: "https://www.listbulb.com/featured-on-listbulb-dark.svg", w: 168, h: 56 } },
  { name: "Startups Lab", href: "https://startupslab.site/product/unfck", badge: { src: "https://cdn.startupslab.site/site-images/logos/badges/badge-dark.png", w: 220, h: 54 } },
];

export function ListedOn() {
  return (
    <section className="listed" aria-labelledby="listed-h">
      <h2 id="listed-h" className="listed__h">
        Listed on
      </h2>
      <ul className="listed__list">
        {LISTINGS.map((l) => (
          <li key={l.name}>
            <a href={l.href} target="_blank" rel="noopener" className="listed__a">
              {l.badge ? <img src={l.badge.src} alt={`UNFCK – Featured on ${l.name}`} width={l.badge.w} height={l.badge.h} /> : l.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
