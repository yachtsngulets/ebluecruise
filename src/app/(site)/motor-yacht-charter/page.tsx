import { CategoryPage, categoryMetadata } from "@/components/CategoryPage";

export const metadata = categoryMetadata("motor-yacht");

export default function Page() {
  return <CategoryPage slug="motor-yacht" />;
}
