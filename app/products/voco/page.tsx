import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("voco");

export default function VocoPage() {
  return <ProductPage slug="voco" />;
}
