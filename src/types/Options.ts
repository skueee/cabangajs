export interface CabangaOptions {
  onTokensRefreshed?: (tokens: RefreshedTokens) => void | Promise<void>;
  notRefreshBeforeEachRequest?: boolean;
}

export interface RefreshedTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}
