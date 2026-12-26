import ProductsLoader from "@/components/loaders/Products/ProductsLoader";
import CategoryMenubar from "@/components/pages/Products/CategoryMenubar";
import ProductBanner from "@/components/pages/Products/ProductBanner";
import ProductsList from "@/components/pages/Products/ProductsList/ProductsList";
import getCategoryProductsForMetadata from "@/lib/getCategoryProductForMetadata";
import { getCategories } from "@/services/category/category.service";
import { Suspense } from "react";

// export const generateStaticParams = async () => {
//   const categories = await getCategoriesForMetadata();
//   return categories.data.map((category: ICategory) => ({
//     slug: String(category.slug),
//   }));
// };

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const response = await getCategoryProductsForMetadata(slug);
  const category = response?.data;

  if (!category) {
    return {
      title: "Category Not Found | AMKOV",
      description: "Browse AMKOV digital camera categories for OEM, ODM, and wholesale supply.",
      robots: {
        index: false,
        follow: false,
      },
      alternates: {
        canonical: `/category/${slug}`,
      },
    };
  }

  const title = category.metaTitle?.trim() || `${category.name} | AMKOV`;
  const description =
    category.metaDescription?.trim() ||
    category.description?.trim() ||
    `Explore ${category.name} digital cameras from AMKOV.`;
  const images = category.thumbnail
    ? [category.thumbnail]
    : ["https://www.amkov.com/logo/logo.png"];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://www.amkov.com/category/${slug}`,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
    alternates: {
      canonical: `/category/${slug}`,
    },
  };
};


const page = async ({ params, searchParams }: { params: { slug: string }, searchParams: { page?: string } }) => {
  const queryString = "limit=50";
  const categories = await getCategories(queryString);
  const slug = (await params).slug
  const pageNum = searchParams.page || "1";
  const searchParamsObj = { category_slug: slug, page: pageNum, limit: "20" }

  return (
    <div>
      <ProductBanner />
      <CategoryMenubar slug={slug} categories={categories?.data} />
      <Suspense fallback={<ProductsLoader />}>
        <ProductsList
          searchParams={searchParamsObj}
        ></ProductsList>
      </Suspense>
    </div>
  )
}

export default page