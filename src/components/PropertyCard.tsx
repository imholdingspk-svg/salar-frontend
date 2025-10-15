import Image from "next/image";
import Link from "next/link";

export type PropertyCardProps = {
  id: number;
  slug: string;
  title: string;
  city?: string;
  price?: number;
  img?: string | null;
};

export default function PropertyCard({ id, slug, title, city, price, img }: PropertyCardProps) {
  return (
    <Link href={/properties/} className="rounded-2xl overflow-hidden border hover:shadow-md transition">
      <div className="aspect-[4/3] relative bg-neutral-100">
        {img && (
          <Image
            src={img.startsWith("http") ? img : ${process.env.STRAPI_API_URL}}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-cover"
            priority
          />
        )}
      </div>
      <div className="p-4">
        <h3 className="font-medium line-clamp-1">{title}</h3>
        <div className="text-sm opacity-70">{city ?? "\u00A0"}</div>
        {price !== undefined && <div className="mt-2 font-semibold">PKR {price.toLocaleString()}</div>}
      </div>
    </Link>
  );
}
