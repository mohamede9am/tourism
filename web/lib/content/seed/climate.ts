import type { SourceLink } from '../types';

/**
 * Cairo's average daily low and high for each month, January first, in °C, exactly as the source gives them:
 * thirty-year averages (1981–2010) from Egypt's meteorological service. Read on 2026-12-23.
 */
export const CAIRO_NORMALS: readonly (readonly [low: number, high: number])[] = [
  [9.7, 19.0],
  [10.3, 20.3],
  [12.3, 23.4],
  [15.4, 28.2],
  [18.4, 31.9],
  [21.4, 34.6],
  [22.9, 34.8],
  [23.3, 34.5],
  [21.7, 33.1],
  [19.0, 29.7],
  [14.6, 24.7],
  [11.0, 20.4],
];

export const CAIRO_CLIMATE_SOURCE: SourceLink = {
  label:
    'World Meteorological Organization, World Weather Information Service: Cairo (monthly averages for 1981–2010 from Egypt’s meteorological service)',
  labelAr:
    'المنظمة العالمية للأرصاد الجوية، خدمة معلومات الطقس العالمية: القاهرة (متوسطات شهرية للفترة 1981–2010 من هيئة الأرصاد الجوية المصرية)',
  url: 'https://worldweather.wmo.int/en/city.html?cityId=248',
};
