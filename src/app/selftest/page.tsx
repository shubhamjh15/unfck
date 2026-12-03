import type { Metadata } from "next";
import SelfTest from "./SelfTest";

export const metadata: Metadata = { title: "Self-test", robots: { index: false, follow: false } };

export default function Page() {
  return <SelfTest />;
}
