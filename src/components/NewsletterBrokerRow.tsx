import { BrokerCard } from "@/components/BrokerCard";
import { NewsletterBox } from "@/components/NewsletterBox";

/** Newsletter sign-up next to Barış's broker card. */
export function NewsletterBrokerRow({ source, className = "" }: { source: string; className?: string }) {
  return (
    <div className={`grid items-stretch gap-6 lg:grid-cols-[1fr_360px] ${className}`}>
      <NewsletterBox source={source} />
      <BrokerCard compact />
    </div>
  );
}
