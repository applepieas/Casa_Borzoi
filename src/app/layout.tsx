import type { Metadata } from "next";
import { fontVars } from "./fonts";
import { IntroCover } from "@/components/IntroCover";
import { RevealMenu } from "@/components/RevealMenu";
import "./globals.css";

export const metadata: Metadata = {
  title: "Casa Borzoi — vaše sousedská večerka",
  description:
    "Co je v regálech, co je v akci a kdy máme otevřeno. Sousedská večerka Casa Borzoi.",
};

/**
 * Arms the opening animation during HTML parse, before the first paint, so the
 * page is already covered in green rather than flashing its content and then
 * being covered. A plain inline script rather than next/script: `beforeInteractive`
 * explicitly does not block hydration and would land too late for this.
 *
 * It opts out entirely for reduced motion, and uncovers after 5s if nothing ever
 * takes over — so a missing or broken animation cannot leave the page stuck
 * behind the cover.
 *
 * IntroCover cancels this timer as soon as it owns the animation. That matters
 * because a background tab keeps running timers but pauses requestAnimationFrame:
 * without the handover the failsafe would rip the cover away mid-descent while
 * GSAP was still waiting for its first frame.
 */
const INTRO_BOOTSTRAP = `(function(){try{
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var d=document.documentElement;d.classList.add('intro');
window.__introFailsafe=setTimeout(function(){d.classList.remove('intro')},5000);
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the bootstrap script below deliberately adds
    // `intro` to <html> before React hydrates, so the server and client class
    // lists differ by design. The suppression is scoped to this element only.
    <html lang="cs" className={`${fontVars} h-full`} suppressHydrationWarning>
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOTSTRAP }} />
        <IntroCover />
        {children}
        {/* Review chrome — remove once a reveal style is chosen. */}
        <RevealMenu />
      </body>
    </html>
  );
}
