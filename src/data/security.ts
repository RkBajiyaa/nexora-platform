export const advantages = [
  {
    icon: "ShieldCheck",
    title: "Layered Account Security",
    description:
      "Encryption in transit and at rest, cold storage for the majority of holdings, and mandatory two-factor authentication on every account.",
  },
  {
    icon: "Code2",
    title: "Clear Reporting",
    description:
      "Product terms, fees, and risk disclosures are documented in plain language and available before you invest — not buried after the fact.",
  },
  {
    icon: "Zap",
    title: "Predictable Withdrawals",
    description:
      "Flexible products are processed on a regular schedule; locked-term products release on their stated dates. No surprise delays.",
  },
  {
    icon: "Headset",
    title: "Direct Support",
    description: "A real support team you can reach by email, phone, or chat during posted support hours.",
  },
] as const;

export const protectionFeatures = [
  {
    icon: "LockKeyhole",
    title: "Encrypted Transactions",
    description: "Data in transit and at rest is encrypted using current industry-standard protocols.",
  },
  {
    icon: "KeyRound",
    title: "Multi-Signature Custody",
    description: "Withdrawals from platform wallets require multiple independent approvals, reducing single points of failure.",
  },
  {
    icon: "Activity",
    title: "Internal Monitoring",
    description: "Automated monitoring flags unusual account activity and withdrawal patterns for manual review.",
  },
] as const;

export const howItWorksSteps = [
  { step: "1", title: "Create Account", description: "Complete our identity verification (KYC) process." },
  { step: "2", title: "Secure Deposit", description: "Transfer supported assets into your Nexora wallet." },
  { step: "3", title: "Select a Product", description: "Choose a yield product that matches your risk tolerance." },
  { step: "4", title: "Track Returns", description: "Monitor performance and payouts from your dashboard." },
] as const;
