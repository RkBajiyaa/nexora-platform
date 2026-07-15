"use client";

import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function NewsletterForm() {
  return (
    <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
      <Input type="email" placeholder="you@email.com" aria-label="Email address" />
      <Button type="submit" size="icon" aria-label="Subscribe">
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
