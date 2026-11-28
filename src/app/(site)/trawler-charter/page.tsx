import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("trawler");

export default function Page() {
  return <CategoryPage slug="trawler" />;
}
