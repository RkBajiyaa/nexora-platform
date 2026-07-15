"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { faqItems, faqCategories } from "@/data/faq";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function FaqPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return faqItems.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesQuery =
        query.trim() === "" ||
        item.question.toLowerCase().includes(query.toLowerCase()) ||
        item.answer.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <>
      <section className="border-b border-white/5">
        <div className="mx-auto max-w-[1280px] px-5 py-20 text-center md:px-16">
          <h1 className="font-display text-display-sm font-bold text-on-surface">
            How can we help you?
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-body-lg text-on-surface-variant">
            Find answers to common questions about deposits, withdrawals, products, and your account.
          </p>
          <div className="relative mx-auto mt-8 max-w-lg">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="pl-11"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-16 md:px-16">
        <div className="flex flex-wrap justify-center gap-2">
          {["All", ...faqCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-label-md font-medium transition-colors",
                category === cat
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-outline-variant text-on-surface-variant hover:border-primary/50 hover:text-primary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          {filtered.length === 0 ? (
            <p className="text-center text-body-md text-on-surface-variant">
              No questions match your search. Try a different term.
            </p>
          ) : (
            <Accordion type="single" collapsible className="glass-panel rounded-xl px-6">
              {filtered.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </section>
    </>
  );
}
