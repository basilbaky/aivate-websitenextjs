import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("riva");

export default function RivaPage() {
  return <ProductPage slug="riva" />;
}
