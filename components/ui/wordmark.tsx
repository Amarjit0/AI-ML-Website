import { Placeholder } from "@/components/ui/placeholder";
import { siteConfig } from "@/lib/site-config";

export function Wordmark() {
  return siteConfig.name || <Placeholder>Company name</Placeholder>;
}
