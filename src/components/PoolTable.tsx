'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Shield, Clock, Activity, DollarSign, AlertTriangle } from 'lucide-react';
import type { ScoredPool, RiskPreference } from '../types/api';

interface PoolTableProps {
  pools: ScoredPool[];
  loading?: boolean;
}

const chainColors: Record<string, string> = {
  Ethereum: 'bg-blue-600',
  Base: 'bg-blue-500',
  Arbitrum: 'bg-cyan-600',
  Optimism: 'bg-red-500',
  Polygon: 'bg-purple-600',
};

const riskColors: Record<number, string> = {
  0: 'text-red-400',
  1: 'text-orange-400',
  2: 'text-yellow-400',
  3: 'text-lime-400',
  4: 'text-green-400',
  5: 'text-emerald-400',
};

const scoreToStars = (score: number) => {
  if (score >= 4.5) return 5;
  if (score >= 3.5) return 4;
  if (score >= 2.5) return 3;
  if (score >= 1.5) return 2;
  return 1;
};

export function PoolTable({ pools, loading }: PoolTableProps) {
  const [expandedPool, setExpandedPool] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-20 bg-white/5 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {pools.map((pool, index) => (
        <motion.div
          key={pool.poolId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-all"
        >
          <div
            className="p-4 cursor-pointer"
            onClick={() => setExpandedPool(expandedPool === pool.poolId ? null : pool.poolId)}
          >
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
              {/* Pool Info */}
              <div className="md:col-span-2">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-8 rounded ${chainColors[pool.chain] || 'bg-gray-600'}`} />
                  <div>
                    <h3 className="font-semibold text-white">{pool.symbol}</h3>
                    <p className="text-sm text-gray-400">{pool.project} • {pool.chain}</p>
                  </div>
                </div>
              </div>

              {/* APY */}
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-400" />
                <div>
                  <p className="text-xs text-gray-400">APY</p>
                  <p className="font-mono text-green-400">{pool.apy.toFixed(2)}%</p>
                </div>
              </div>

              {/* TVL */}
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-blue-400" />
                <div>
                  <p className="text-xs text-gray-400">TVL</p>
                  <p className="font-mono text-blue-400">${(pool.tvlUsd / 1e6).toFixed(1)}M</p>
                </div>
              </div>

              {/* Score */}
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-purple-400" />
                <div>
                  <p className="text-xs text-gray-400">Score</p>
                  <p className={`font-mono ${riskColors[scoreToStars(pool.riskAdjustedScore)]}`}>
                    {pool.riskAdjustedScore.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Risk Level */}
              <div className="flex items-center gap-2 justify-end">
                <Activity className="w-4 h-4 text-orange-400" />
                <div className="text-right">
                  <p className="text-xs text-gray-400">Risk</p>
                  <p className="text-sm text-orange-400 capitalize">{pool.ilRisk || 'Unknown'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Expanded Details */}
          {expandedPool === pool.poolId && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="border-t border-white/10 px-4 py-3 bg-black/20"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">Stablecoin:</span>
                  <span className="text-white">{pool.stablecoin ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-400">IL Risk:</span>
                  <span className="text-white">{pool.ilRisk || 'N/A'}</span>
                </div>
                {pool.scores && (
                  <>
                    <div>
                      <p className="text-gray-400 text-xs">APY Score</p>
                      <p className="text-white font-mono">{pool.scores.baseApy?.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">TVL Score</p>
                      <p className="text-white font-mono">{pool.scores.tvl?.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Audit Score</p>
                      <p className="text-white font-mono">{pool.scores.auditStatus?.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Chain Score</p>
                      <p className="text-white font-mono">{pool.scores.chainRisk?.toFixed(2)}</p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
