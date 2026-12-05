"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { href, splitPath, type Lang } from "@/i18n/config";

// not-found pages get no params, so the language comes from the URL.
const text: Record<Lang, { before: string; accent: string; sub: string; back: string }> = {
  en: { before: "This page took a", accent: "wrong turn", sub: "The page you are looking for doesn’t exist or has been moved.", back: "Back to home" },
  uk: { before: "Ця сторінка", accent: "звернула не туди", sub: "Сторінки, яку ви шукаєте, не існує або її переміщено.", back: "На головну" },
  ru: { before: "Эта страница", accent: "свернула не туда", sub: "Страницы, которую вы ищете, не существует или она перемещена.", back: "На главную" },
  zh: { before: "这个页面", accent: "走错了路", sub: "您要找的页面不存在或已被移动。", back: "返回首页" },
};

export default function NotFound() {
  const { lang } = splitPath(usePathname() ?? "/");
  const t = text[lang];
  return (
    <PageHero
      eyebrow="404"
      title={
        <>
          {t.before} <span className="accent">{t.accent}</span>
        </>
      }
      sub={t.sub}
    >
      <Link href={href(lang, "/")} className="btn btn-primary btn-lg">
        {t.back}
      </Link>
    </PageHero>
  );
}
