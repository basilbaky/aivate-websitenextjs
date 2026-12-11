import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("cura");

export default function CuraPage() {
  return <ProductPage slug="cura" />;
}
