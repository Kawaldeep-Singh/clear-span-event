export function HeroRibbons() {
  return <svg aria-hidden="true" viewBox="0 0 900 760" className="pointer-events-none absolute -right-[26rem] -top-44 h-[54rem] w-[64rem] opacity-45 md:-right-56 md:top-0 md:h-[58rem] md:w-[68rem]">
    <path className="ribbon-path" d="M280 40C720 130 770 360 420 430C40 505 155 710 550 650C810 610 860 455 660 380" stroke="#F26A10" strokeWidth="76" opacity=".34" />
    <path className="ribbon-path" d="M210 80C640 150 700 325 430 390C125 465 170 620 488 585C700 560 760 440 620 385" stroke="#FFC20E" strokeWidth="28" opacity=".58" />
    <path className="ribbon-path" d="M350 35C820 80 880 335 588 415C320 490 345 670 630 630" stroke="#00AEEF" strokeWidth="18" opacity=".6" />
  </svg>;
}
export function RibbonDivider({ dark = false }: { dark?: boolean }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 h-14 overflow-hidden ${dark ? "opacity-30" : "opacity-20"}`}><svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full"><path d="M0 18C190 90 340 90 520 24S870-8 1030 40s270 63 410-9" fill="none" stroke="#F26A10" strokeWidth="9"/><path d="M0 45C190 100 340 100 520 51S870 15 1030 62s270 56 410 1" fill="none" stroke="#00AEEF" strokeWidth="5"/><path d="M0 65C190 112 340 110 520 72S870 40 1030 80s270 50 410 10" fill="none" stroke="#FFC20E" strokeWidth="4"/></svg></div>;
}
export function FooterRibbon() {
  return <svg aria-hidden="true" viewBox="0 0 560 560" className="pointer-events-none absolute -right-32 -top-36 h-[30rem] w-[30rem] opacity-[.07]"><path d="M170 35c305 42 340 210 150 267C95 364 106 515 365 483c116-14 166-82 115-143" fill="none" stroke="#00AEEF" strokeWidth="58" strokeLinecap="round"/><path d="M120 86c281 26 312 154 139 207-202 63-156 189 62 171 91-8 145-57 125-108" fill="none" stroke="#FFC20E" strokeWidth="38" strokeLinecap="round"/><path d="M82 138c253 10 283 113 133 151-150 38-111 132 41 126 66-3 107-35 99-76" fill="none" stroke="#F26A10" strokeWidth="24" strokeLinecap="round"/></svg>;
}
