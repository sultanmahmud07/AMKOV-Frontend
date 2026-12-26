import Categories from "@/components/pages/Categories/Categories";
import { getCategories } from "@/services/category/category.service";
import { getProducts } from "@/services/product/product.service";
import { ICategory, IProduct } from "@/types/product.interface";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AMKOV Camera Categories | OEM & ODM Camera Manufacturer",
  description:
    "Browse AMKOV digital camera categories, including vlogging, waterproof, optical zoom, video, instant-print and kids cameras.",
  alternates: {
    canonical: "/categories",
  },
};

export default async function CategoriesPage() {
  const [categoriesRes, productsRes] = await Promise.all([
    getCategories("limit=50"),
    getProducts("limit=200&sort=orderBy,-createdAt"),
  ]);

  const categories: ICategory[] = Array.isArray(categoriesRes?.data)
    ? categoriesRes.data
    : [];
  const allProducts: IProduct[] = Array.isArray(productsRes?.data)
    ? productsRes.data
    : [];

  const categoryCounts: Record<string, number> = {};
  for (const product of allProducts) {
    if (Array.isArray(product.categories)) {
      for (const cat of product.categories) {
        const catId = typeof cat === "string" ? cat : cat?._id;
        if (catId) {
          categoryCounts[catId] = (categoryCounts[catId] || 0) + 1;
        }
      }
    }
  }

  const trendy = allProducts.filter((p) => p.isTrendy);
  const trendingProducts = (trendy.length > 0 ? trendy : allProducts).slice(0, 5);

  return (
    <div>
      <Categories
        categories={categories}
        categoryCounts={categoryCounts}
        trendingProducts={trendingProducts}
      />
    </div>
  );
}
