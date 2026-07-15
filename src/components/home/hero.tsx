"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const sampleRows = [
  { name: "Stablecoin Yield Shield", risk: "Low", apy: "8.0%", bar: "35%" },
  { name: "Ethereum Validator Staking", risk: "Medium", apy: "4.2%", bar: "58%" },
  { name: "Bitcoin Growth Fund", risk: "High", apy: "12.5%", bar: "82%" },
];

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden border-b border-white/5">
      {/* Decorative background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/4 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] translate-x-1/2 rounded-full bg-tertiary/10 blur-[100px]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-40 grid-fade-mask" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-center px-5 py-24 text-center md:px-16 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex max-w-4xl flex-col items-center"
        >
          <span className="mb-8 inline-flex items-center rounded-full border border-white/10 bg-surface-container-high/50 px-4 py-1.5 backdrop-blur-md">
            <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-primary" />
            <span className="text-label-sm font-semibold uppercase tracking-widest text-primary">
              Institutional-Grade Security Platform
            </span>
          </span>

          <h1 className="font-display text-[40px] font-bold leading-[1.1] tracking-tight text-on-surface md:text-display-lg md:leading-[72px]">
            Secure Your <span className="text-gradient">Financial Future</span> with Nexora
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-body-lg text-on-surface-variant">
            High-yield digital asset investment products engineered for stability. Explore
            managed yield strategies with transparent terms and enterprise-level risk
            management.
          </p>

          <div className="mt-10 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/products">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="ghost" className="w-full sm:w-auto" asChild>
              <Link href="/about">Learn About Us</Link>
            </Button>
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="glass-panel relative mt-20 w-full max-w-5xl overflow-hidden rounded-xl p-2"
        >
          <div className="relative overflow-hidden rounded-lg bg-surface-container-lowest/60 p-6 md:p-10">
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-30" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div className="text-left">
                  <p className="text-label-md font-semibold text-on-surface">
                    Portfolio Overview
                  </p>
                  <p className="text-label-sm text-on-surface-variant">Illustrative sample</p>
                </div>
              </div>
              <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-label-sm font-semibold text-primary">
                Sample Data
              </span>
            </div>

            <div className="relative mt-8 grid gap-4 text-left md:grid-cols-3">
              {sampleRows.map((row) => (
                <div
                  key={row.name}
                  className="flex flex-col justify-between rounded-lg border border-white/5 bg-surface-container-high/40 p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-label-md font-medium text-on-surface">{row.name}</p>
                    <span className="shrink-0 text-label-sm text-on-surface-variant">
                      {row.risk}
                    </span>
                  </div>
                  <div className="mt-6">
                    <p className="font-display text-2xl font-semibold text-primary">{row.apy}</p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-primary-container"
                        style={{ width: row.bar }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="relative mt-6 text-left text-label-sm text-on-surface-variant">
              Illustrative example only. Target rates shown, not guaranteed returns.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
