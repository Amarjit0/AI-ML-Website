"use client";

import { Button } from "@/components/ui/button";
import { Orb } from "@/components/assistant/orb";
import { openAssistant } from "@/components/assistant/open-assistant";

export function OpenAssistantButton({ prompt, label = "Ask our assistant" }: { prompt?: string; label?: string }) {
  return (
    <Button variant="secondary" className="pl-2" onClick={() => openAssistant({ prompt })}>
      <Orb className="size-7" />
      {label}
    </Button>
  );
}
