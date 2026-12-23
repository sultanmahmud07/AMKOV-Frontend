import type { Metadata } from "next";
import Script from "next/script";
import DistributionPageContent from "@/components/pages/Distribution/DistributionPageContent";
import { DISTRIBUTOR_FAQS } from "@/components/pages/Distribution/distributionFaqs";
import { ICategory, IProduct } from "@/types/product.interface";
import { BASEURL } from "@/utils/constant";

const SITE_URL = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://amkov.com"
).replace(/\/+$/, "");

export const metadata: Metadata = {
  title: "Become an AMKOV Distributor | Wholesale Camera Distribution",
  description:
    "Apply to distribute AMKOV digital cameras in your market. Review eligible buyer channels, browse our retail-ready camera categories, and submit your distributor inquiry.",
  alternates: {
    canonical: "/become-a-distributor",
  },
  openGraph: {
    title: "Become an AMKOV Distributor | Wholesale Camera Distribution",
    description:
      "Discuss AMKOV camera distribution in your market. Submit your company profile, sales channel, and product interests for wholesale review.",
    url: `${SITE_URL}/become-a-distributor`,
    type: "website",
  },
};

async function fetchDistributionCatalog(): Promise<{
  categories: ICategory[];
  products: IProduct[];
}> {
  try {
    const [catRes, prodRes] = await Promise.all([
      fetch(`${BASEURL}/category?limit=20`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      }),
      fetch(`${BASEURL}/product?limit=8`, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      }),
    ]);

    const categories: ICategory[] = catRes.ok
      ? (await catRes.json())?.data || []
      : [];
    const products: IProduct[] = prodRes.ok
      ? (await prodRes.json())?.data || []
      : [];

    return {
      categories: Array.isArray(categories) ? categories : [],
      products: Array.isArray(products) ? products : [],
    };
  } catch {
    return { categories: [], products: [] };
  }
}

export default async function BecomeDistributorPage() {
  const { categories, products } = await fetchDistributionCatalog();

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Become an AMKOV Distributor",
    description:
      "Apply to distribute AMKOV digital cameras in your market. Review our qualification process, camera categories, and distributor application form.",
    url: `${SITE_URL}/become-a-distributor`,
    isPartOf: {
      "@type": "WebSite",
      name: "AMKOV",
      url: SITE_URL,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Become a Distributor",
        item: `${SITE_URL}/become-a-distributor`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DISTRIBUTOR_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <Script
        id="distributor-webpage-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Script
        id="distributor-breadcrumb-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Script
        id="distributor-faq-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <DistributionPageContent categories={categories} products={products} />
    </>
  );
}
