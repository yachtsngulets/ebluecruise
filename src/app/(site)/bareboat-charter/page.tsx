import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("bareboat");

export default function Page() {
  return <CategoryPage slug="bareboat" />;
}
