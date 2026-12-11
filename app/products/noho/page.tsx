import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("noho");

export default function NohoPage() {
  return <ProductPage slug="noho" />;
}
