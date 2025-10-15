import Filters from "@/components/Filters";
import PropertyCard from "@/components/PropertyCard";
import { api, q } from "@/lib/api";

type StrapiList<T> = { data: { id: number; attributes: T }[]; meta: { pagination: { page:number; pageSize:number; pageCount:number; total:number } } };
type Media = { data?: { attributes: { url: string } } };

type Property = {
  title: string; slug: string; city?: string; price?: number;
  gallery?: Media; createdAt: string;
  purpose?: string; type?: string;
};

function buildFilters(searchParams: Record<string,string | string[] | undefined>) {
  const filters: any = {};
  if (searchParams.city) filters["city"] = { $eq: String(searchParams.city) };
  if (searchParams.purpose) filters["purpose"] = { $eq: String(searchParams.purpose) };
  if (searchParams.type) filters["type"] = { $eq: String(searchParams.type) };
  if (searchParams.min || searchParams.max) {
    filters["price"] = {};
    if (searchParams.min) filters["price"]["$gte"] = Number(searchParams.min);
    if (searchParams.max) filters["price"]["$lte"] = Number(searchParams.max);
  }
  return filters;
}

export default async function PropertiesPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const page = Number(searchParams.page ?? 1);
  const data = await api<StrapiList<Property>>(
    `/properties${q({
      populate: { gallery: { populate: "*" } },
      "pagination[page]": page,
      "pagination[pageSize]": 24,
      sort: "createdAt:desc",
      filters: buildFilters(searchParams),
    })}`,
    { revalidate: 60, tags: ["properties"] }
  );

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="text-3xl font-semibold mb-6">Browse Properties</h1>
      <div className="mb-6"><Filters /></div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.data.map(({ id, attributes }) => {
          const img = attributes.gallery?.data?.attributes?.url ?? null;
          return (
            <PropertyCard
              key={id}
              id={id}
              slug={attributes.slug}
              title={attributes.title}
              city={attributes.city}
              price={attributes.price}
              img={img}
            />
          );
        })}
      </div>
    </main>
  );
}
