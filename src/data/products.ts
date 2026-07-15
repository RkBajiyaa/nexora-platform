export type RiskLevel = "Low" | "Medium" | "High";

export interface Product {
  slug: string;
  name: string;
  icon: string;
  risk: RiskLevel;
  tagline: string;
  description: string;
  minInvestment: string;
  targetApy: string;
  duration: string;
  rewards: string;
  popular?: boolean;
}

// Target APY figures are illustrative/target rates, not guaranteed returns.
// Confirm exact current figures with the investment team before publishing —
// crypto yield products should never advertise a "guaranteed" rate.
export const products: Product[] = [
  {
    slug: "stablecoin-yield-shield",
    name: "Stablecoin Yield Shield",
    icon: "Shield",
    risk: "Low",
    tagline: "Conservative, stablecoin-denominated strategy",
    description:
      "Allocates across vetted, over-collateralized lending protocols using stablecoin pairs only, aiming to limit exposure to crypto price volatility.",
    minInvestment: "$500",
    targetApy: "8.0%",
    duration: "30 Days",
    rewards: "Weekly",
  },
  {
    slug: "ethereum-validator-staking",
    name: "Ethereum Validator Staking",
    icon: "Coins",
    risk: "Medium",
    tagline: "Direct network staking exposure",
    description:
      "Participates in Ethereum network validation through professionally operated nodes, generating native staking yield with no lock-up requirement.",
    minInvestment: "0.5 ETH",
    targetApy: "4.2%",
    duration: "Flexible",
    rewards: "Daily",
    popular: true,
  },
  {
    slug: "bitcoin-growth-fund",
    name: "Bitcoin Growth Fund",
    icon: "TrendingUp",
    risk: "High",
    tagline: "Actively managed BTC accumulation strategy",
    description:
      "An actively managed strategy that seeks to accumulate BTC over time using systematic, rules-based trading. Higher return potential comes with higher volatility.",
    minInvestment: "$1,000",
    targetApy: "12.5%",
    duration: "90 Days",
    rewards: "Weekly",
  },
];

export const investmentPhilosophy = [
  {
    icon: "LineChart",
    title: "Rules-Based Strategy",
    description:
      "Positions are sized and rebalanced according to documented, systematic rules rather than discretionary calls, so behaviour is consistent and reviewable.",
  },
  {
    icon: "Scale",
    title: "Risk-Tiered Products",
    description:
      "Every product is labelled by risk tier up front. Lower-risk products intentionally target lower, steadier returns; higher-risk products carry real downside.",
  },
  {
    icon: "Landmark",
    title: "Collateral Discipline",
    description:
      "Where products interact with lending protocols, we favour over-collateralized positions and monitor collateralization ratios on an ongoing basis.",
  },
] as const;

export const riskControls = [
  {
    icon: "ShieldCheck",
    title: "Independent Contract Review",
    description:
      "Third-party protocols we integrate with are selected based on their own public audit history where available. We publish which protocols we use for each product.",
  },
  {
    icon: "Lock",
    title: "Segregated Custody",
    description:
      "Client assets are held in wallets segregated from operating funds, secured with multi-signature and, for larger balances, cold storage.",
  },
  {
    icon: "FileCheck2",
    title: "Written Risk Disclosures",
    description:
      "Every product page links to a plain-language risk disclosure describing what can cause loss of principal, including smart-contract and market risk.",
  },
  {
    icon: "SlidersHorizontal",
    title: "Collateralization Limits",
    description:
      "For lending-linked strategies, we enforce internal minimum collateralization ratios and reduce exposure automatically if thresholds are approached.",
  },
] as const;

export const howToInvestSteps = [
  {
    step: "1",
    title: "Create Account",
    description: "Sign up and complete identity verification (KYC) required for regulated financial onboarding.",
  },
  {
    step: "2",
    title: "Fund Wallet",
    description: "Deposit supported fiat or crypto assets into your Nexora wallet.",
  },
  {
    step: "3",
    title: "Choose a Product",
    description: "Review the risk tier, target yield, and disclosures, then confirm your allocation.",
  },
] as const;
