export interface ScoredPool {
  poolId: string;
  chain: string;
  project: string;
  symbol: string;
  apy: number;
  tvlUsd: number;
  riskAdjustedScore: number;
  scores?: {
    baseApy: number;
    tvl: number;
    protocolAge: number;
    auditStatus: number;
    ilRisk: number;
    tvlTrend: number;
    chainRisk: number;
  };
  stablecoin: boolean;
  ilRisk: string | null;
}

export type RiskPreference = 'conservative' | 'moderate' | 'aggressive';

export interface YieldApiResponse {
  pools: ScoredPool[];
  timestamp: string;
  totalPools: number;
}
