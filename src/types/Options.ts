export interface CabangaOptions {
  onTokensRefreshed?: (tokens: RefreshedTokens) => void | Promise<void>;
}

export interface RefreshedTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}
