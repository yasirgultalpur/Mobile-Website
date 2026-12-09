import { APPLE_IPHONE_MARKET_PRICES } from './appleIphones';
import { GOOGLE_PIXEL_MARKET_PRICES } from './googlePixels';
import { MOTOROLA_MARKET_PRICES } from './motorolaPhones';
import { ONEPLUS_MARKET_PRICES } from './oneplusPhones';
import { SAMSUNG_FLAGSHIP_MARKET_PRICES } from './samsungFlagships';
import { MarketPriceRangeEntry } from '../../types/marketPrice';

export const SEEDED_MARKET_PRICE_RANGES: MarketPriceRangeEntry[] = [
  ...SAMSUNG_FLAGSHIP_MARKET_PRICES,
  ...APPLE_IPHONE_MARKET_PRICES,
  ...GOOGLE_PIXEL_MARKET_PRICES,
  ...MOTOROLA_MARKET_PRICES,
  ...ONEPLUS_MARKET_PRICES,
];
