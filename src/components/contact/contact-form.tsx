"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { inquiryTypes } from "@/data/contact";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Frontend-only for now — wire this up to a real endpoint before launch.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="glass-panel rounded-xl p-10 text-center">
        <h3 className="font-display text-headline-lg font-semibold text-on-surface">
          Message received
        </h3>
        <p className="mt-2 text-body-md text-on-surface-variant">
          This is a demo form — no message was actually sent. Connect it to a real backend before
          launch.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-5 rounded-xl p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" required placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required placeholder="you@email.com" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="inquiry">Inquiry Type</Label>
        <Select>
          <SelectTrigger id="inquiry">
            <SelectValue placeholder="Select a topic" />
          </SelectTrigger>
          <SelectContent>
            {inquiryTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" required placeholder="How can we help?" />
      </div>

      <Button type="submit" className="w-full">
        <Lock className="h-4 w-4" />
        Submit Request
      </Button>
    </form>
  );
}
