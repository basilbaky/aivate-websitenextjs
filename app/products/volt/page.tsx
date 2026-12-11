import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("volt");

export default function VoltPage() {
  return <ProductPage slug="volt" />;
}
