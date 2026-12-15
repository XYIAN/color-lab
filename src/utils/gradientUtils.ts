export function generateGradientCSS(
  colors: string[],
  direction: 'linear' | 'radial',
  angle?: number
): string {
  if (colors.length === 0) return '';
  if (colors.length === 1) return colors[0];

  if (direction === 'linear') {
    const gradientAngle = angle ?? 45;
    return `linear-gradient(${gradientAngle}deg, ${colors.join(', ')})`;
  } else {
    return `radial-gradient(circle, ${colors.join(', ')})`;
  }
}

export function hexToRgba(hex: string, alpha: number = 1): string {
  // Expand shorthand (#abc -> #aabbcc) so both forms accepted by validateColor convert correctly
  const full = hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex;
  const r = parseInt(full.slice(1, 3), 16);
  const g = parseInt(full.slice(3, 5), 16);
  const b = parseInt(full.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function rgbaToHex(rgba: string): string {
  const match = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return '#000000';

  const r = parseInt(match[1]);
  const g = parseInt(match[2]);
  const b = parseInt(match[3]);

  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b
    .toString(16)
    .padStart(2, '0')}`;
}

export function generateRandomGradient(): string[] {
  const colors = [
    '#FF6B6B',
    '#4ECDC4',
    '#45B7D1',
    '#96CEB4',
    '#FFEAA7',
    '#DDA0DD',
    '#98D8C8',
    '#F7DC6F',
    '#BB8FCE',
    '#85C1E9',
  ];

  const shuffled = [...colors].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 2 + Math.floor(Math.random() * 3));
}

export function validateColor(color: string): boolean {
  const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  const rgbRegex = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
  const rgbaRegex = /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;

  return hexRegex.test(color) || rgbRegex.test(color) || rgbaRegex.test(color);
}

export const GLASS_BLUR_RANGE = { min: 0, max: 50 } as const;
export const GLASS_OPACITY_RANGE = { min: 0, max: 1 } as const;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export interface GlassStyle {
  backdropFilter: string;
  backgroundColor: string;
  border: string;
}

/** Glassmorphism style for an rgba() base colour; blur and opacity are clamped to their ranges. */
export function generateGlassStyle(
  blur: number,
  opacity: number,
  backgroundColor: string = 'rgba(255, 255, 255, 0.1)'
): GlassStyle {
  const safeBlur = clamp(blur, GLASS_BLUR_RANGE.min, GLASS_BLUR_RANGE.max);
  const safeOpacity = clamp(opacity, GLASS_OPACITY_RANGE.min, GLASS_OPACITY_RANGE.max);
  return {
    backdropFilter: `blur(${safeBlur}px)`,
    backgroundColor: backgroundColor.replace(/[\d.]+\)$/, `${safeOpacity})`),
    border: '1px solid rgba(255, 255, 255, 0.2)',
  };
}

export function generateGlassCSS(blur: number, opacity: number, backgroundColor?: string): string {
  const style = generateGlassStyle(blur, opacity, backgroundColor);
  return `backdrop-filter: ${style.backdropFilter};
background-color: ${style.backgroundColor};
border: ${style.border};`;
}
