import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12">
      {/* Back to top */}
      <a
        href="#top"
        className="block bg-brand-500 hover:bg-brand-400 text-white text-center text-sm py-3.5"
      >
        Back to top
      </a>

      {/* Multi-column links */}
      <div className="bg-brand-700 text-white">
        <div className="max-w-[1300px] mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <FooterCol title="Metals">
            <FooterLink href="/shop?category=aluminum">Aluminum</FooterLink>
            <FooterLink href="/shop?category=stainless-steel">Stainless Steel</FooterLink>
            <FooterLink href="/shop?category=carbon-alloy-tool-steel">Carbon, Alloy &amp; Tool Steel</FooterLink>
            <FooterLink href="/shop?category=copper-bronze-brass">Copper, Bronze &amp; Brass</FooterLink>
            <FooterLink href="/shop?category=copper-nickel">Copper-Nickel Tube</FooterLink>
            <FooterLink href="/shop?category=nickel-alloys">Nickel Alloys</FooterLink>
            <FooterLink href="/shop?category=magnesium">Magnesium</FooterLink>
            <FooterLink href="/shop?category=gratings">Gratings</FooterLink>
          </FooterCol>
          <FooterCol title="Engineering Plastics">
            <FooterLink href="/shop?metal=delrin">Delrin / Acetal</FooterLink>
            <FooterLink href="/shop?metal=nylon">Nylon</FooterLink>
            <FooterLink href="/shop?metal=peek">PEEK</FooterLink>
            <FooterLink href="/shop?metal=ptfe">PTFE / Teflon</FooterLink>
            <FooterLink href="/shop?metal=uhmw">UHMW</FooterLink>
            <FooterLink href="/shop?metal=hdpe">HDPE</FooterLink>
            <FooterLink href="/shop?metal=polycarbonate">Polycarbonate</FooterLink>
            <FooterLink href="/shop?category=engineering-plastics">All plastics</FooterLink>
          </FooterCol>
          <FooterCol title="Customer Service">
            <FooterStatic>Your account</FooterStatic>
            <FooterStatic>Your orders</FooterStatic>
            <FooterStatic>Shipping rates &amp; policies</FooterStatic>
            <FooterStatic>Returns &amp; replacements</FooterStatic>
            <FooterStatic>Help center</FooterStatic>
            <FooterLink href="/drops">Today&apos;s Deals</FooterLink>
          </FooterCol>
          <FooterCol title="About BuyMetal">
            <FooterStatic>About us</FooterStatic>
            <FooterStatic>Careers</FooterStatic>
            <FooterStatic>Locations</FooterStatic>
            <FooterStatic>Quality &amp; certifications</FooterStatic>
            <FooterStatic>Sustainability</FooterStatic>
          </FooterCol>
        </div>

        <div className="border-t border-brand-500">
          <div className="max-w-[1300px] mx-auto px-6 py-6 flex items-center gap-3 justify-center">
            <span aria-hidden className="inline-block w-2 h-2 rounded-full bg-accent" />
            <span className="font-extrabold text-2xl tracking-tight">BuyMetal</span>
            <span className="text-[11px] text-steel-300 self-end mb-1.5">.com</span>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="bg-brand-900 text-steel-300 text-xs py-6">
        <div className="max-w-[1300px] mx-auto px-6 flex flex-col items-center gap-2">
          <div className="flex flex-wrap gap-4 justify-center">
            <span>Conditions of Use</span>
            <span>Privacy Notice</span>
            <span>Interest-Based Ads</span>
            <span>Cookie Preferences</span>
          </div>
          <div>© {new Date().getFullYear()} BuyMetal. Demo storefront — prices and stock are illustrative.</div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="font-bold mb-2 text-white">{title}</h4>
      <ul className="space-y-1.5 flex flex-col">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link href={href} className="text-steel-300 hover:underline">
        {children}
      </Link>
    </li>
  );
}

function FooterStatic({ children }: { children: React.ReactNode }) {
  return <li className="text-steel-300">{children}</li>;
}
