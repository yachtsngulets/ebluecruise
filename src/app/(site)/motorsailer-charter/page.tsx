import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("motorsailer");

export default function Page() {
  return <CategoryPage slug="motorsailer" />;
}
