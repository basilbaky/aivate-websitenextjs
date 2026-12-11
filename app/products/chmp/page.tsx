import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("chmp");

export default function ChmpPage() {
  return <ProductPage slug="chmp" />;
}
