"use client";

import FruitStickerFooter from "@/components/ui/fruit-sticker-footer";
import type { DrawerKind } from "@/components/Drawers";
import { CONTACT_CHANNELS } from "@/data/company";

interface StudioFooterProps {
  onOpenDrawer: (kind: DrawerKind) => void;
}

export function StudioFooter({ onOpenDrawer }: StudioFooterProps) {
  const handleLinkClick = (_label: string, href?: string) => {
    if (href === "#drawer:archive") {
      onOpenDrawer("archive");
    } else if (href === "#drawer:faq") {
      onOpenDrawer("faq");
    } else if (href === "#drawer:team") {
      onOpenDrawer("team");
    }
  };

  return (
    <FruitStickerFooter
      id="contact"
      headline="Let's build,"
      farewells={["now!", "smart!", "faster!", "dubai!", "cheers!"]}
      lines={[
        "Start with a free 30-minute AI Implementation Session with David.",
        "Office-4C, 1072 Residence Bldg, Deira, Dubai · Open 24/7 for Custom Skills.",
      ]}
      email={CONTACT_CHANNELS.salesEmail}
      links={[
        { label: "Book Free Session", href: CONTACT_CHANNELS.bookingUrl, external: true },
        { label: "WhatsApp", href: CONTACT_CHANNELS.whatsappUrl, external: true },
        { label: "AED 97 Skill", href: CONTACT_CHANNELS.skill97Url, external: true },
        { label: "11 Industries", href: "#drawer:archive" },
        { label: "Pricing & FAQ", href: "#drawer:faq" },
        { label: "Team & Free Course", href: "#drawer:team" },
      ]}
      name="iMPLEMENTAi.ae · Talent Bridge HR Consultancies Co. L.L.C."
      year={2026}
      accent="var(--tokens--primary)"
      ink="var(--tokens--text-primary)"
      muted="var(--tokens--text-tertiary)"
      background="var(--tokens--surface)"
      fontSans="var(--font-heading)"
      height="86svh"
      stickers={[
        { fruit: "skill", x: 1.5, y: 66, size: 0.9, rotate: -8, color: "#dceeff" },
        { fruit: "workflow", x: 10.5, y: 98, size: 0.74, rotate: 10, color: "#ffe9a8" },
        { fruit: "folder", x: 63, y: -28, size: 0.66, rotate: -9, shape: "oval", behind: true, color: "#d8f3dc" },
        { fruit: "shield", x: 99, y: 84, size: 0.6, rotate: 6, shape: "oval", color: "#e8ddff" },
      ]}
      brandSlot={
        <a href="#top" aria-label="iMPLEMENTAi.ae home" className="inline-flex items-center">
          <img
            src="/images/implementai/logo.png"
            alt="iMPLEMENTAi"
            width={996}
            height={150}
            className="imp-logo-light h-[20px] w-auto block"
          />
          <img
            src="/images/implementai/logo-dark.png"
            alt="iMPLEMENTAi"
            width={996}
            height={150}
            className="imp-logo-dark h-[20px] w-auto block"
          />
        </a>
      }
      onLinkClick={handleLinkClick}
    />
  );
}
