import Image from "next/image";
import HomeLink from "@/components/home-link";
import LanguageSwitcher from "@/components/language-switcher";
import NavLinks from "@/components/nav-links";

export default function Header({ lang, nav }) {
  const links = [
    { href: `/${lang}`, label: nav.home, color: "#a9ddf6" },
    { href: `/${lang}#trabajo`, section: "trabajo", label: nav.work, color: "#ff8fb4" },
    { href: `/${lang}#sobre-mi`, section: "sobre-mi", label: nav.about, color: "#c7b2fa" },
    { href: `/${lang}#estudio`, section: "estudio", label: nav.studio, color: "#85ebba" },
    { href: `/${lang}#contacto`, section: "contacto", label: nav.contact, color: "#ffc48a" },
  ];

  return (
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-x-4 bg-[#fff0a6] px-4 py-1 md:px-6">
      <HomeLink href={`/${lang}`} aria-label={`Isabel, ${nav.home}`} className="block">
        <Image
          src="/logo/isabel-logo.webp"
          alt=""
          width={715}
          height={444}
          priority
          sizes="100px"
          className="h-12 w-auto md:h-14"
        />
      </HomeLink>
      <div className="flex items-center gap-5">
        <NavLinks id="desktop" lang={lang} links={links} className="hidden items-center gap-1 md:flex" />
        <LanguageSwitcher lang={lang} />
      </div>
      <NavLinks
        id="mobile"
        lang={lang}
        links={links}
        className="order-last flex w-full items-center justify-between pb-1 md:hidden"
      />
    </header>
  );
}
