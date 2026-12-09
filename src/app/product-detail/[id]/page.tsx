
import { ProductDetailView } from "@/sections/(public)/product-details/view";

export const metadata = {
  title: "Product Details | Ertugrul",
  description: "Explore product details at Ertugrul.",
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function Page({ params }: PageProps) {
  return <ProductDetailView params={params} />;
}
