import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("gulet");

export default function Page() {
  return <CategoryPage slug="gulet" />;
}
