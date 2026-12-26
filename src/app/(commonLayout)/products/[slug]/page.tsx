import ProductDetailLoader from "@/components/loaders/Products/ProductDetailLoader";
import ProductDetails from "@/components/pages/Products/ProductDetails/ProductDetails";
import ProductFaqSection from "@/components/pages/Products/ProductDetails/ProductFaqSection";
import ProductInformationWrapper from "@/components/pages/Products/ProductDetails/ProductInformationWrapper";
import RelatedProducts from "@/components/pages/Products/ProductDetails/RelatedProducts";
import getProductDetailsForMetadata from "@/lib/getProductDetailsForMetadata";
import { IParams } from "@/types/index.interface";
import { IProductFaq } from "@/types/product.interface";
import { Metadata } from "next";
import { Suspense } from "react";

const SITE_URL = "https://www.amkov.com";

const getAbsoluteImageUrl = (img?: string) => {
  if (!img) return `${SITE_URL}/logo/logo.png`;
  if (img.startsWith("http")) return img;
  return `${SITE_URL}${img.startsWith("/") ? "" : "/"}${img}`;
};

const stripHtml = (html?: string) =>
  (html || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const response = await getProductDetailsForMetadata(slug);
  const product = response?.data;

  if (!product) {
    return {
      title: "Product Not Found | AMKOV",
      description: "Explore AMKOV digital cameras for OEM, ODM, and global wholesale supply.",
      robots: {
        index: false,
        follow: false,
      },
      alternates: {
        canonical: `/products/${slug}`,
      },
    };
  }

  const title = product.metaTitle?.trim() || `${product.name} | AMKOV`;
  const plainDesc = stripHtml(product.description);
  const bulletSummary = Array.isArray(product.bulletPoints)
    ? product.bulletPoints.filter(Boolean).join(" • ")
    : "";
  const description =
    product.metaDescription?.trim() ||
    (bulletSummary || plainDesc || `${product.name} from AMKOV — OEM, ODM & wholesale digital cameras.`).slice(0, 160);

  const productImages = Array.isArray(product.images)
    ? product.images.filter(Boolean).map(getAbsoluteImageUrl)
    : [];
  const ogImages = productImages.length > 0 ? productImages : [`${SITE_URL}/logo/logo.png`];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${SITE_URL}/products/${slug}`,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages,
    },
    alternates: {
      canonical: `/products/${slug}`,
    },
  };
};

const page = async ({ params }: IParams) => {
  const { slug } = await params;
  const productData = await getProductDetailsForMetadata(slug);
  const product = productData?.data;

  const productImages = Array.isArray(product?.images)
    ? product.images.filter(Boolean).map(getAbsoluteImageUrl)
    : [`${SITE_URL}/logo/logo.png`];

  const plainDescription = stripHtml(product?.description);
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product?.name || "",
    description:
      product?.metaDescription?.trim() ||
      plainDescription.slice(0, 300) ||
      product?.name ||
      "",
    sku: product?.slug || slug,
    url: `${SITE_URL}/products/${slug}`,
    image: productImages,
    brand: {
      "@type": "Brand",
      name: "AMKOV",
    },
    ...(product?.categories?.[0]?.name
      ? { category: product.categories[0].name }
      : {}),
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${slug}`,
      priceCurrency: "USD",
      price: product?.basePrice ? product.basePrice.toString() : "0.00",
      availability: "https://schema.org/InStock",
    },
  };

  const defaultFaqs: IProductFaq[] = [
    {
      question: `Does AMKOV support OEM/ODM customization for the ${product?.name || "camera"}?`,
      answer: `Yes, as a professional camera manufacturer, AMKOV supports full OEM/ODM customization for the ${product?.name || "camera"}. This includes custom silkscreen branding, private label packaging, customized housing colors, custom firmware startup screens, and translation settings in multiple languages.`,
    },
    {
      question: "What is the B2B wholesale ordering process and MOQ?",
      answer:
        "Our wholesale ordering starts with sample validation to ensure specifications match your requirements. The minimum order quantity (MOQ) depends on your customization needs (such as custom packaging or custom molding). Contact our sales team for details.",
    },
    {
      question: "Are certifications (CE, FCC, RoHS) available for importing?",
      answer:
        "Yes. All AMKOV camera products are manufactured under strict ISO9001 quality guidelines and comply with international regulations such as CE, FCC, RoHS, and toy safety standards (EN71/CPC for kids models) to ensure seamless custom importing.",
    },
  ];

  const productFaqs: IProductFaq[] =
    Array.isArray(product?.faqs) && product.faqs.length > 0
      ? product.faqs
      : defaultFaqs;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: productFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Suspense key={slug} fallback={<ProductDetailLoader></ProductDetailLoader>}>
        <ProductDetails product={product}></ProductDetails>
        <Suspense fallback={
          <div className="h-96 flex items-center justify-center"><span className="text-gray-500">Loading product information...</span></div>}
        >
          <ProductInformationWrapper product={product} />
        </Suspense>

        <ProductFaqSection productName={product?.name} faqs={productFaqs} />

        <Suspense fallback={
          <div className="h-96 flex items-center justify-center"><span className="text-gray-500">Loading related products...</span></div>}
        >
          <RelatedProducts productId={product?._id} CategoryId={product?.categories?.[0]?._id} />
        </Suspense>
      </Suspense>

    </div>
  )
}

export default page