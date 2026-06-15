// Theme constants for the portfolio app
export const COLORS = {
  // Primary gradient colors
  primary: '#6366F1',
  primaryDark: '#4F46E5',
  primaryLight: '#818CF8',
  
  // Accent colors
  accent: '#EC4899',
  accentLight: '#F472B6',
  
  // Background colors (Dark theme)
  background: '#0F172A',
  backgroundLight: '#1E293B',
  backgroundCard: '#1E293B',
  
  // Text colors
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  
  // Skill colors
  skillBg: 'rgba(99, 102, 241, 0.15)',
  
  // Gradients
  gradientStart: '#6366F1',
  gradientEnd: '#EC4899',
};

export const FONTS = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
};

export const SIZES = {
  // Global sizes
  base: 8,
  small: 12,
  font: 14,
  medium: 16,
  large: 18,
  xlarge: 24,
  xxlarge: 32,
  xxxlarge: 40,
  
  // Spacing
  padding: 16,
  margin: 16,
  radius: 12,
  radiusLarge: 20,
};

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
};

export default { COLORS, FONTS, SIZES, SHADOWS };
