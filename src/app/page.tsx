'use client';

import { useState, useEffect, useCallback } from 'react';
import { HeatMapBackground } from '../components/HeatMapBackground';
import { PoolTable } from '../components/PoolTable';
import { TrendingUp, Filter, RefreshCw, Zap } from 'lucide-react';
import type { ScoredPool, RiskPreference } from '../types/api';

const API_BASE = 'https://defi-yield-intel.defirevived.workers.dev';

export default function Home() {
  const [pools, setPools] = useState<ScoredPool[]>([]);
  const [loading, setLoading] = useState(true);
  const [riskPreference, setRiskPreference] = useState<RiskPreference>('moderate');
  const [selectedChain, setSelectedChain] = useState<string>('all');
  const [minTvl, setMinTvl] = useState<number>(100000);

  const fetchPools = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        riskPreference,
        minTvl: minTvl.toString(),
        top: '50',
      });
      if (selectedChain !== 'all') {
        params.set('chain', selectedChain);
      }

      const res = await fetch(`${API_BASE}/api/yield/optimal?${params}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setPools(data.pools || []);
    } catch (error) {
      console.error('Error fetching pools:', error);
      // Fallback to mock data for demo
      setPools(getMockPools());
    } finally {
      setLoading(false);
    }
  }, [riskPreference, selectedChain, minTvl]);

  useEffect(() => {
    fetchPools();
  }, [fetchPools]);

  const chains = ['all', 'Ethereum', 'Base', 'Arbitrum', 'Optimism', 'Polygon'];

  return (
    <main className="min-h-screen relative">
      <HeatMapBackground intensity={0.8} speed={0.03} interactive={true} />

      {/* Overlay gradient for readability */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80 -z-1 pointer-events-none" />

      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm bg-black/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">DeFi Yield Intelligence</h1>
                <p className="text-sm text-gray-400">Risk-adjusted yield optimization</p>
              </div>
            </div>
            <button
              onClick={fetchPools}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-xs text-gray-400">Top APY</p>
                <p className="text-xl font-mono text-green-400">
                  {pools.length > 0 ? `${Math.max(...pools.map(p => p.apy)).toFixed(1)}%` : '--'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Filter className="w-5 h-5 text-blue-400" />
              <div>
                <p className="text-xs text-gray-400">Pools Analyzed</p>
                <p className="text-xl font-mono text-blue-400">{pools.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-xs text-gray-400">Avg Score</p>
                <p className="text-xl font-mono text-purple-400">
                  {pools.length > 0
                    ? (pools.reduce((sum, p) => sum + p.riskAdjustedScore, 0) / pools.length).toFixed(2)
                    : '--'}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-orange-400" />
              <div>
                <p className="text-xs text-gray-400">Last Update</p>
                <p className="text-xl font-mono text-orange-400">{new Date().toLocaleTimeString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Risk Preference */}
            <div>
              <label className="text-xs text-gray-400 mb-2 block">Risk Preference</label>
              <div className="flex gap-2">
                {(['conservative', 'moderate', 'aggressive'] as RiskPreference[]).map((risk) => (
                  <button
                    key={risk}
                    onClick={() => setRiskPreference(risk)}
                    className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      riskPreference === risk
                        ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10'
                    }`}
                  >
                    {risk.charAt(0).toUpperCase() + risk.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Chain Filter */}
            <div>
              <label className="text-xs text-gray-400 mb-2 block">Chain</label>
              <select
                value={selectedChain}
                onChange={(e) => setSelectedChain(e.target.value)}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-white/20"
              >
                {chains.map((chain) => (
                  <option key={chain} value={chain} className="bg-gray-900">
                    {chain.charAt(0).toUpperCase() + chain.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Min TVL */}
            <div>
              <label className="text-xs text-gray-400 mb-2 block">Min TVL: ${(minTvl / 1000000).toFixed(1)}M</label>
              <input
                type="range"
                min="0"
                max="10000000"
                step="500000"
                value={minTvl}
                onChange={(e) => setMinTvl(Number(e.target.value))}
                className="w-full accent-orange-500"
              />
            </div>
          </div>
        </div>

        {/* Pool Table */}
        <PoolTable pools={pools} loading={loading} />
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 backdrop-blur-sm bg-black/40 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          <p>Powered by DeFi Yield Intelligence API • Data from DefiLlama + GoPlus Security</p>
        </div>
      </footer>
    </main>
  );
}

// Mock data fallback
function getMockPools(): ScoredPool[] {
  return [
    {
      poolId: '0x1234-ethereum-aave-usdc',
      chain: 'Ethereum',
      project: 'Aave',
      symbol: 'USDC',
      apy: 8.5,
      tvlUsd: 250000000,
      riskAdjustedScore: 4.2,
      stablecoin: true,
      ilRisk: 'none',
      scores: { baseApy: 0.6, tvl: 0.9, protocolAge: 0.95, auditStatus: 1, ilRisk: 1, tvlTrend: 0.7, chainRisk: 0.8 },
    },
    {
      poolId: '0x5678-base-aerodrome-eth-usdc',
      chain: 'Base',
      project: 'Aerodrome',
      symbol: 'ETH-USDC',
      apy: 45.2,
      tvlUsd: 85000000,
      riskAdjustedScore: 3.8,
      stablecoin: false,
      ilRisk: 'low',
      scores: { baseApy: 0.85, tvl: 0.7, protocolAge: 0.5, auditStatus: 0.8, ilRisk: 0.7, tvlTrend: 0.9, chainRisk: 0.7 },
    },
    {
      poolId: '0x9abc-arbitrum-gmx-glp',
      chain: 'Arbitrum',
      project: 'GMX',
      symbol: 'GLP',
      apy: 28.7,
      tvlUsd: 420000000,
      riskAdjustedScore: 4.5,
      stablecoin: false,
      ilRisk: 'low',
      scores: { baseApy: 0.75, tvl: 0.95, protocolAge: 0.8, auditStatus: 0.9, ilRisk: 0.7, tvlTrend: 0.6, chainRisk: 0.85 },
    },
    {
      poolId: '0xdef0-optimism-velodrome-op-usdc',
      chain: 'Optimism',
      project: 'Velodrome',
      symbol: 'OP-USDC',
      apy: 62.3,
      tvlUsd: 35000000,
      riskAdjustedScore: 3.2,
      stablecoin: false,
      ilRisk: 'medium',
      scores: { baseApy: 0.9, tvl: 0.5, protocolAge: 0.6, auditStatus: 0.7, ilRisk: 0.5, tvlTrend: 0.8, chainRisk: 0.6 },
    },
    {
      poolId: '0x1111-polygon-quickswap-matic-usdc',
      chain: 'Polygon',
      project: 'QuickSwap',
      symbol: 'MATIC-USDC',
      apy: 18.9,
      tvlUsd: 120000000,
      riskAdjustedScore: 3.9,
      stablecoin: false,
      ilRisk: 'low',
      scores: { baseApy: 0.7, tvl: 0.8, protocolAge: 0.85, auditStatus: 0.8, ilRisk: 0.7, tvlTrend: 0.5, chainRisk: 0.65 },
    },
  ];
}
