import { Placeholder } from "@/components/ui/placeholder";

/** A real value, or a marked placeholder when it has not been provided. */
export function PlaceholderValue({ value, label = "N" }: { value: string; label?: string }) {
  return value || <Placeholder>{label}</Placeholder>;
}
