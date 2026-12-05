import { Hero } from "@/components/home/Hero";
import { Partners } from "@/components/home/Partners";
import { PortfolioStack } from "@/components/home/PortfolioStack";
import { Reviews } from "@/components/home/Reviews";
import { Contact } from "@/components/home/Contact";
import { Marquee } from "@/components/Marquee";
import { getDict } from "@/i18n";
import { href } from "@/i18n/config";
import { resolveLang, type LangParams } from "@/i18n/meta";
import { getPartners, getProjects, stack } from "@/lib/content";

export default async function HomePage({ params }: LangParams) {
  const lang = await resolveLang(params);
  const d = getDict(lang);
  const portfolioHref = href(lang, "/portfolio");
  return (
    <>
      <Hero lang={lang} />
      <Marquee items={stack} />
      <Partners partners={getPartners(lang)} portfolioHref={portfolioHref} t={d.partners} />
      <PortfolioStack projects={getProjects(lang).slice(0, 4)} portfolioHref={portfolioHref} t={d.stack} mobileLabel={d.portfolio.mobile} />
      <Reviews lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
