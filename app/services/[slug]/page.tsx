import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageLong } from "@/components/blocks/ServicePageLong";
import { ServicePageShort } from "@/components/blocks/ServicePageShort";
import { getServicePage } from "@/content/service-pages";
import { services } from "@/content/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const page = getServicePage(slug);
  if (!page) return {};
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: `/services/${slug}` },
  };
}

/** Picks the long or short template from content (07 §Folder structure). */
export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const page = getServicePage(slug);
  const service = services.find((s) => s.slug === slug);
  if (!page || !service) notFound();

  return page.template === "long" ? (
    <ServicePageLong page={page} service={service} />
  ) : (
    <ServicePageShort page={page} service={service} />
  );
}
