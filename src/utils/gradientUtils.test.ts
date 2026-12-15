import { describe, expect, it } from 'vitest';
import {
  generateGlassCSS,
  generateGlassStyle,
  generateGradientCSS,
  generateRandomGradient,
  hexToRgba,
  rgbaToHex,
  validateColor,
} from './gradientUtils';

describe('generateGradientCSS', () => {
  it('returns an empty string for no colours', () => {
    expect(generateGradientCSS([], 'linear')).toBe('');
  });

  it('returns the colour itself for a single stop', () => {
    expect(generateGradientCSS(['#FF6B6B'], 'radial')).toBe('#FF6B6B');
  });

  it('builds a linear gradient at the given angle', () => {
    expect(generateGradientCSS(['#FF6B6B', '#4ECDC4'], 'linear', 90)).toBe(
      'linear-gradient(90deg, #FF6B6B, #4ECDC4)'
    );
  });

  it('defaults a linear gradient to 45 degrees', () => {
    expect(generateGradientCSS(['#000000', '#ffffff'], 'linear')).toBe(
      'linear-gradient(45deg, #000000, #ffffff)'
    );
  });

  it('honours an explicit angle of 0', () => {
    expect(generateGradientCSS(['#000000', '#ffffff'], 'linear', 0)).toBe(
      'linear-gradient(0deg, #000000, #ffffff)'
    );
  });

  it.each([0, 45, 135, 270, 360])('accepts %i degrees', angle => {
    expect(generateGradientCSS(['#111111', '#222222'], 'linear', angle)).toContain(`${angle}deg`);
  });

  it('builds a radial gradient and ignores the angle', () => {
    expect(generateGradientCSS(['#FF6B6B', '#4ECDC4'], 'radial', 90)).toBe(
      'radial-gradient(circle, #FF6B6B, #4ECDC4)'
    );
  });

  it('keeps all five stops in order', () => {
    const stops = ['#111111', '#222222', '#333333', '#444444', '#555555'];
    expect(generateGradientCSS(stops, 'linear', 180)).toBe(
      `linear-gradient(180deg, ${stops.join(', ')})`
    );
  });
});

describe('hexToRgba', () => {
  it('converts six-digit hex', () => {
    expect(hexToRgba('#FF6B6B')).toBe('rgba(255, 107, 107, 1)');
  });

  it('applies the alpha channel', () => {
    expect(hexToRgba('#000000', 0.25)).toBe('rgba(0, 0, 0, 0.25)');
  });

  it('expands three-digit hex', () => {
    expect(hexToRgba('#f0a', 0.5)).toBe('rgba(255, 0, 170, 0.5)');
  });
});

describe('rgbaToHex', () => {
  it('converts rgb and rgba strings', () => {
    expect(rgbaToHex('rgb(255, 107, 107)')).toBe('#ff6b6b');
    expect(rgbaToHex('rgba(0, 0, 0, 0.5)')).toBe('#000000');
  });

  it('pads single-digit channels', () => {
    expect(rgbaToHex('rgb(1, 2, 3)')).toBe('#010203');
  });

  it('falls back to black for unparseable input', () => {
    expect(rgbaToHex('not a colour')).toBe('#000000');
  });

  it('round-trips with hexToRgba', () => {
    expect(rgbaToHex(hexToRgba('#4ecdc4'))).toBe('#4ecdc4');
  });
});

describe('validateColor', () => {
  it.each(['#fff', '#FFFFFF', '#4ecdc4', 'rgb(0, 0, 0)', 'rgba(255, 255, 255, 0.5)'])(
    'accepts %s',
    color => {
      expect(validateColor(color)).toBe(true);
    }
  );

  it.each(['', 'fff', '#ffff', '#gggggg', 'red', 'rgb(0, 0)', 'hsl(0, 0%, 0%)'])(
    'rejects %s',
    color => {
      expect(validateColor(color)).toBe(false);
    }
  );
});

describe('generateRandomGradient', () => {
  it('returns between two and four distinct valid colours', () => {
    for (let i = 0; i < 50; i++) {
      const colors = generateRandomGradient();
      expect(colors.length).toBeGreaterThanOrEqual(2);
      expect(colors.length).toBeLessThanOrEqual(4);
      expect(new Set(colors).size).toBe(colors.length);
      expect(colors.every(validateColor)).toBe(true);
    }
  });
});

describe('generateGlassStyle', () => {
  it('builds the glass style from blur and opacity', () => {
    expect(generateGlassStyle(10, 0.1)).toEqual({
      backdropFilter: 'blur(10px)',
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    });
  });

  it('replaces only the alpha of a custom base colour', () => {
    expect(generateGlassStyle(4, 0.35, 'rgba(10, 20, 30, 0.9)').backgroundColor).toBe(
      'rgba(10, 20, 30, 0.35)'
    );
  });

  it('clamps blur to 0-50px', () => {
    expect(generateGlassStyle(-5, 0.1).backdropFilter).toBe('blur(0px)');
    expect(generateGlassStyle(500, 0.1).backdropFilter).toBe('blur(50px)');
  });

  it('clamps opacity to 0-1', () => {
    expect(generateGlassStyle(10, -1).backgroundColor).toBe('rgba(255, 255, 255, 0)');
    expect(generateGlassStyle(10, 7).backgroundColor).toBe('rgba(255, 255, 255, 1)');
  });
});

describe('generateGlassCSS', () => {
  it('renders the three declarations', () => {
    expect(generateGlassCSS(12, 0.2)).toBe(
      [
        'backdrop-filter: blur(12px);',
        'background-color: rgba(255, 255, 255, 0.2);',
        'border: 1px solid rgba(255, 255, 255, 0.2);',
      ].join('\n')
    );
  });
});
