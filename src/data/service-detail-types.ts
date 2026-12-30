export type DetailIconKey =
  | "code"
  | "zap"
  | "layout"
  | "cloud"
  | "check"
  | "headphones"
  | "smartphone"
  | "palette"
  | "target"
  | "play"
  | "trending"
  | "pen";

export interface ServiceFeature {
  title: string;
  description: string;
  icon: DetailIconKey;
}

export interface ServiceDetail {
  slug: string;
  name: string;
  eyebrow: string;
  lead: string;
  heroImage: string;
  caseImage: string;
  features: ServiceFeature[];
  stack: string[];
  outcomeTitle: string;
  outcomeValue: string;
  outcomeSubtitle: string;
}
