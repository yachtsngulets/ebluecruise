import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("catamaran");

export default function Page() {
  return <CategoryPage slug="catamaran" />;
}
