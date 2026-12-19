import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ServiceView } from "@/components/service-view";
import { getService, servicePages } from "@/data/services";
import { site } from "@/data/site";
import { breadcrumbJson, serviceJson } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMeta({ title: service.title, description: service.lede, path: service.href });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const prices = site.prices;
  const offer =
    slug === "remote-support"
      ? { price: prices.remote.amount }
      : slug === "trip-design"
        ? { lowPrice: prices.tripDesign.from, highPrice: prices.tripDesign.to }
        : { lowPrice: prices.dayButler.from, highPrice: prices.dayButler.to };

  return (
    <>
      <JsonLd
        data={serviceJson({
          name: service.title,
          description: service.emphasis ?? service.lede,
          path: service.href,
          ...offer,
        })}
      />
      <JsonLd
        data={breadcrumbJson([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
          { name: service.title, path: service.href },
        ])}
      />
      <ServiceView service={service} />
    </>
  );
}
