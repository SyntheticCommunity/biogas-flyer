import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import posters from "./posters.json";

export const metadata = {
  title: "2026 年宣传海报 | 沼液还田科普站",
  description: "按月份浏览 2026 年沼液还田科普宣传海报。",
};

const groups = Map.groupBy(posters, ({ date }) => date.slice(5, 7));

export default function FlyersPage() {
  return (
    <>
      <div className="bg-[#1E3A5F] px-6 py-14 text-center text-white sm:py-20">
        <p className="mb-3 text-sm font-semibold text-amber-300">沼液还田科普</p>
        <h1 className="text-3xl font-bold sm:text-5xl">2026 年宣传海报</h1>
        <p className="mt-4 text-sm text-blue-100">共 {posters.length} 张 · 点击海报查看原图</p>
      </div>
      <div className="mx-auto max-w-6xl px-5 py-9 sm:px-10">
        <nav aria-label="按月份浏览" className="mb-12 flex flex-wrap gap-2">
          {[...groups.keys()].map((month) => (
            <a key={month} href={`#month-${month}`} className="rounded-full border border-slate-300 px-4 py-2 text-sm hover:border-amber-600">
              {Number(month)} 月
            </a>
          ))}
        </nav>
        {[...groups].map(([month, entries]) => (
          <section key={month} id={`month-${month}`} className="mb-12 scroll-mt-16">
            <h2 className="mb-5 border-l-4 border-[#C4880C] pl-3 text-xl font-bold">
              {Number(month)} 月
            </h2>
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {entries.map(({ image, date, title, articleSlug, dateInferred }) => (
                <li key={image} className="overflow-hidden rounded-xl border border-slate-200 shadow-sm dark:border-slate-700">
                  <a href={image} aria-label={`${date} ${title}，查看原图`.trim()} className="block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-amber-600">
                    <div className="relative aspect-[3/4] bg-[#f5f2ec] dark:bg-slate-800">
                      <Image src={image} alt={title} fill sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" className="object-contain" />
                    </div>
                  </a>
                  <div className="space-y-2 px-4 py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-semibold">{title}</h3>
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        <time dateTime={date}>{date}</time>
                        {dateInferred && "（推算）"}
                      </span>
                    </div>
                    <Link
                      href={`/posts/${articleSlug}`}
                      aria-label={`${date} ${title}，阅读相关文章`.trim()}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#1E3A5F] underline underline-offset-4 hover:text-[#795006] dark:text-blue-300 dark:hover:text-amber-300"
                    >
                      阅读相关文章 <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Footer />
    </>
  );
}
