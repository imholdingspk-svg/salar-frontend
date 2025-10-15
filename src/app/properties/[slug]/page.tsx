import Image from "next/image";
import LeadForm from "@/components/LeadForm";
import { api, q } from "@/lib/api";

type MediaItem = { attributes: { url: string; alternativeText?: string } };
type Media = { data?: MediaItem[] | MediaItem };

type Property = {
  title: string; slug: string; city?: string; price?: number;
  beds?: number; baths?: number; areaSize?: number; description?: string;
  gallery?: Media;
};

type StrapiList<T> = { data: { id:number; attributes: T }[] };

export default async function PropertyDetail({ params }: { params: { slug: string } }) {
  const res = await api<StrapiList<Property>>(
    `/properties${q({ filters: { slug: { $eq: params.slug } }, populate: "*" })}`,
    { revalidate: 60, tags: ["properties"] }
  );
  const item = res.data[0];
  if (!item) return <main className="mx-auto max-w-5xl px-6 py-10"><h1>Not found</h1></main>;

  const g = item.attributes.gallery?.data;
  const list: MediaItem[] = Array.isArray(g) ? g : g ? [g] : [];

  return (
    <main className="mx-auto max-w-5xl px-6 py-10 grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <h1 className="text-3xl font-semibold">{item.attributes.title}</h1>
        <div className="opacity-70 mt-1">{item.attributes.city ?? ""}</div>
        <div className="mt-3 text-xl font-semibold">PKR {item.attributes.price?.toLocaleString()}</div>

        <div className="mt-6 grid gap-3 grid-cols-2 sm:grid-cols-3">
          {list.slice(0,6).map((m, i) => (
            <div key={i} className="relative aspect-[4/3] bg-neutral-100 rounded-xl overflow-hidden">
              <Image
                src={m.attributes.url.startsWith("http") ? m.attributes.url : `${process.env.STRAPI_API_URL}${m.attributes.url}`}
                alt={m.attributes.alternativeText ?? item.attributes.title}
                fill className="object-cover"
              />
            </div>
          ))}
        </div>

        <article className="prose prose-neutral max-w-none mt-8">
          <p>{item.attributes.description ?? ""}</p>
        </article>
      </div>

      <aside className="lg:pl-8">
        <div className="border rounded-2xl p-6 sticky top-6">
          <h2 className="text-xl font-semibold mb-4">Request a Call</h2>
          <LeadForm interestId={item.id} />
        </div>
      </aside>
    </main>
  );
}
