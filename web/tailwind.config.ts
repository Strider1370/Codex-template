import type { Config } from 'tailwindcss';

/**
 * KRDS(대한민국 디지털정부 디자인시스템) 공식 토큰 기반 Tailwind 설정.
 * 색상/타이포 값은 KRDS 공식 토큰(design/krds/)에서 가져온 정품 값.
 * 참고: KRDS는 base 10px(62.5%) 기준 rem을 쓰지만, 여기선 Tailwind 기본과
 *       충돌을 막기 위해 px로 환산해 정의한다 (1rem = 10px).
 */
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // KRDS Primary (정부 블루)
        primary: {
          DEFAULT: '#256ef4',
          5: '#ecf2fe', 10: '#d8e5fd', 20: '#b1cefb', 30: '#86aff9',
          40: '#4c87f6', 50: '#256ef4', 60: '#0b50d0', 70: '#083891',
          80: '#052561', 90: '#03163a', 95: '#020f27',
        },
        secondary: {
          DEFAULT: '#346fb2',
          50: '#346fb2', 60: '#1c589c', 70: '#063a74',
        },
        gray: {
          0: '#ffffff', 5: '#f4f5f6', 10: '#e6e8ea', 20: '#cdd1d5',
          30: '#b1b8be', 40: '#8a949e', 50: '#6d7882', 60: '#58616a',
          70: '#464c53', 80: '#33363d', 90: '#1e2124', 95: '#131416',
        },
        // 재난 심각도용 의미색 (KRDS 시스템 색 계열)
        danger: { DEFAULT: '#de3412', bg: '#fdeeec' },
        warning: { DEFAULT: '#ffb114', bg: '#fff7e8' },
        success: { DEFAULT: '#008a1e', bg: '#eef9f0' },
        info: { DEFAULT: '#256ef4', bg: '#ecf2fe' },
      },
      fontFamily: {
        sans: ['Pretendard GOV', 'Pretendard', 'system-ui', 'Apple SD Gothic Neo', 'Malgun Gothic', 'sans-serif'],
      },
      fontSize: {
        // KRDS 타이포 스케일 (px 환산) — [size, lineHeight]
        'display-l': ['60px', { lineHeight: '1.25', fontWeight: '700' }],
        'display-m': ['44px', { lineHeight: '1.25', fontWeight: '700' }],
        'display-s': ['36px', { lineHeight: '1.3', fontWeight: '700' }],
        'heading-xl': ['40px', { lineHeight: '1.3', fontWeight: '700' }],
        'heading-l': ['32px', { lineHeight: '1.35', fontWeight: '700' }],
        'heading-m': ['24px', { lineHeight: '1.4', fontWeight: '700' }],
        'heading-s': ['19px', { lineHeight: '1.45', fontWeight: '700' }],
        'heading-xs': ['17px', { lineHeight: '1.45', fontWeight: '700' }],
        'body-l': ['19px', { lineHeight: '1.6' }],
        'body-m': ['17px', { lineHeight: '1.6' }],
        'body-s': ['15px', { lineHeight: '1.55' }],
        'body-xs': ['13px', { lineHeight: '1.5' }],
        'label-l': ['19px', { lineHeight: '1.4', fontWeight: '500' }],
        'label-m': ['17px', { lineHeight: '1.4', fontWeight: '500' }],
        'label-s': ['15px', { lineHeight: '1.4', fontWeight: '500' }],
      },
      borderRadius: { krds: '6px', 'krds-lg': '12px' },
      maxWidth: { container: '1200px' },
    },
  },
  plugins: [],
};

export default config;
