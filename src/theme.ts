import { Platform, useColorScheme } from 'react-native';

export interface ThemeColors {
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  onPrimary: string;
  border: string;
  error: string;
  inputBackground: string;
  placeholder: string;
  headerBackground: string;
  headerText: string;
}

export interface ThemeFontSizes {
  small: number;
  body: number;
  large: number;
  title: number;
  hero: number;
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  fontSizes: ThemeFontSizes;
  fontFamily: string;
  spacing: ThemeSpacing;
  radius: number;
}

const fontFamily: string =
  Platform.select({
    ios: 'System',
    android: 'sans-serif',
    web: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    default: 'System',
  }) ?? 'System';

const fontSizes: ThemeFontSizes = {
  small: 14,
  body: 16,
  large: 20,
  title: 28,
  hero: 56,
};

const spacing: ThemeSpacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

const radius = 12;

export const lightTheme: Theme = {
  dark: false,
  colors: {
    background: '#F4F7FB',
    surface: '#FFFFFF',
    text: '#0B1726',
    textSecondary: '#3D4B5C',
    primary: '#1456B8',
    onPrimary: '#FFFFFF',
    border: '#C9D3E0',
    error: '#B3261E',
    inputBackground: '#FFFFFF',
    placeholder: '#5F6B7A',
    headerBackground: '#1456B8',
    headerText: '#FFFFFF',
  },
  fontSizes,
  fontFamily,
  spacing,
  radius,
};

export const darkTheme: Theme = {
  dark: true,
  colors: {
    background: '#0E1621',
    surface: '#182433',
    text: '#F1F5FA',
    textSecondary: '#B8C4D3',
    primary: '#7DB4FF',
    onPrimary: '#0B1726',
    border: '#2E3D50',
    error: '#FF8A80',
    inputBackground: '#1F2D3F',
    placeholder: '#93A1B3',
    headerBackground: '#182433',
    headerText: '#F1F5FA',
  },
  fontSizes,
  fontFamily,
  spacing,
  radius,
};

export function useTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === 'dark' ? darkTheme : lightTheme;
}