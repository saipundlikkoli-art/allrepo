import PageHeader from "@/components/PageHeader";
import { pageMeta } from "@/lib/seo";
import CardGrid from "@/components/CardGrid";
import { site } from "@/lib/site";

const s = site.extra!;
export const metadata = pageMeta(s.title, `${s.sub}. ${s.items.map((i) => i.title).join(", ")}. ${site.contact.name}.`, `/${s.slug}`);

export default function Page() {
  return (
    <>
      <PageHeader title={s.title} sub={s.sub} />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16"><CardGrid items={s.items} /></section>
    </>
  );
}
