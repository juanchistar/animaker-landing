export type GameStatus = 'early' | 'season1';

export const CONFIG = {
  playUrl: (import.meta.env.VITE_PLAY_URL as string) || 'https://play.blockmaker.xyz',
  gameStatus: ((import.meta.env.VITE_GAME_STATUS as string) || 'early') as GameStatus,
  blockmakerUrl: 'https://blockmaker.xyz',
  appUrl: 'https://app.blockmaker.xyz',
  paymakerUrl: 'https://pay.blockmaker.xyz',
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string) || 'play@blockmaker.xyz',
  logo: '/animaker-logo.jpg',
};
