export const API_KEY = process.env.LIFI_API_KEY || '';
export const EARN_BASE_URL = 'https://earn.li.fi/v1/earn';
export const COMPOSER_BASE_URL = 'https://li.quest/v1';

export interface Vault {
  name: string;
  slug: string;
  address: string;
  chainId: number;
  network: string;
  protocol: Protocol;
  underlyingTokens: Token[];
  lpTokens: Token[];
  rewardTokens: Token[];
  tags: string[];
  analytics: VaultAnalytics;
  caps?: any;
  timeLock: number;
  kyc?: boolean;
  isTransactional: boolean;
  isRedeemable: boolean;
  depositPacks?: TransactionPack[];
  redeemPacks?: TransactionPack[];
}

export interface Protocol {
  name: string;
  url: string;
}

export interface Token {
  symbol: string;
  address: string;
  decimals: number;
  weight?: number;
}

export interface VaultAnalytics {
  apy: {
    base?: number;
    reward?: number;
    total: number;
  };
  apy1d?: number;
  apy7d?: number;
  apy30d?: number;
  tvl: {
    usd: string;
    native?: string;
  };
  updatedAt: string;
}

export interface TransactionPack {
  name: string;
  stepsType: 'instant' | 'batch';
}

export interface VaultResponse {
  data: Vault[];
  nextCursor?: string;
  total: number;
}
