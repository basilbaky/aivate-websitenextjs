import ProductPage, { productMetadata } from "@/components/ProductPage";

export const metadata = productMetadata("snip");

export default function SnipPage() {
  return <ProductPage slug="snip" />;
}
