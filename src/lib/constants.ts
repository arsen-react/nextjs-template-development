export enum HttpStatus {
  Unauthorized = 401,
  Forbidden = 403,
}

export enum AuthCookie {
  Token = "token",
  // Exists while the token is new enough to use without a refresh
  TokenFresh = "tokenFresh",
}

// Change these to match your backend
export const AUTH_API = {
  refreshToken: "/refreshToken",
} as const;

export const AUTH_TOKEN_HEADER = "token";

// Must be shorter than the time a token stays valid
export const TOKEN_REFRESH_AFTER_SECONDS = 10 * 60;

export const TOKEN_REFRESH_RETRY_SECONDS = 60;

export const TOKEN_COOKIE_MAX_AGE_SECONDS = 30 * 24 * 60 * 60;

export const POSTS_PAGE_SIZE = 10;

export enum Theme {
  Light = "light",
  Dark = "dark",
}

export enum Language {
  English = "en",
  German = "de",
}

export enum SettingsCookie {
  Language = "language",
  // Set by src/components/ui/sidebar.tsx
  Sidebar = "sidebar_state",
}

// Each name is written in its own language
export const LANGUAGE_NAMES: Record<Language, string> = {
  [Language.English]: "English",
  [Language.German]: "Deutsch",
};

export const LANGUAGE_COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;
