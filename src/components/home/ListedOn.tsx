/**
 * "Listed on" strip: only directories where UNFCK actually has a public
 * listing. Add an entry when a submission goes live (see
 * unfck.site-audit/directories.md), never before.
 * Static badges are self-hosted. VerifiedDR requires a live badge for verification.
 */
const LISTINGS: { name: string; href: string; badge?: { src: string; w: number; h: number } }[] = [
  { name: "Peerlist", href: "https://peerlist.io/shubhamjh175/project/unfck" },
  { name: "PeerPush", href: "https://peerpush.com/p/unfck" },
  { name: "Smol Launch", href: "https://smollaunch.com", badge: { src: "/listed/smollaunch.svg", w: 150, h: 40 } },
  { name: "CapyLaunch", href: "https://capylaunch.com/tools/unfck", badge: { src: "/listed/capylaunch.svg", w: 200, h: 48 } },
  { name: "ShipNLaunch", href: "https://www.shipnlaunch.com/", badge: { src: "/listed/shipnlaunch.svg", w: 240, h: 56 } },
  { name: "ListBulb", href: "https://www.listbulb.com/tools/unfck", badge: { src: "/listed/listbulb.svg", w: 168, h: 56 } },
  { name: "Startups Lab", href: "https://startupslab.site/product/unfck", badge: { src: "/listed/startupslab.png", w: 220, h: 54 } },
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
              {l.badge ? <img src={l.badge.src} alt={`UNFCK – Featured on ${l.name}`} width={l.badge.w} height={l.badge.h} loading="lazy" decoding="async" /> : l.name}
            </a>
          </li>
        ))}
        <li>
          <a href="https://verifieddr.com/website/unfck-site" target="_blank" rel="nofollow noopener noreferrer" className="listed__a">
            <img src="https://verifieddr.com/badge/unfck-site.svg?metric=truedr" alt="UNFCK website score on VerifiedDR" width="207" height="68" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          </a>
        </li>
      </ul>
    </section>
  );
}
