export interface CabangaOptions {
  onTokensRefreshed?: (tokens: RefreshedTokens) => void | Promise<void>;
  notRefreshBeforeEachRequest?: boolean;
  userAgent?: string;
}

export interface RefreshedTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}
