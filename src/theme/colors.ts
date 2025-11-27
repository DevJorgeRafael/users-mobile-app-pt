// 🎨 Sistema de diseño unificado
export const colors = {
    // Primary (Azul principal - usado en botones, FAB, headers)
    primary: '#2563EB',
    primaryLight: '#3B82F6',
    primaryBg: '#DBEAFE',

    // Background
    background: '#F3F4F6',
    surface: '#FFFFFF',

    // Borders
    border: '#E5E7EB',
    borderLight: '#F3F4F6',

    // Text
    textPrimary: '#111827',
    textSecondary: '#1F2937',
    textTertiary: '#4B5563',
    textMuted: '#6B7280',
    textDisabled: '#9CA3AF',
    textPlaceholder: '#D1D5DB',

    // Status
    success: '#10B981',
    successLight: '#D1FAE5',
    successBg: '#A7F3D0',

    error: '#EF4444',
    errorLight: '#FEE2E2',
    errorBg: '#FEF2F2',

    // Icons
    icon: '#9CA3AF',
    iconActive: '#6B7280',

    // Switch
    switchOff: '#E5E7EB',
    switchOffThumb: '#9CA3AF',
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
};

export const typography = {
    title: {
        fontSize: 22,
        fontWeight: '800' as const,
    },
    subtitle: {
        fontSize: 20,
        fontWeight: '800' as const,
    },
    heading: {
        fontSize: 17,
        fontWeight: '700' as const,
    },
    body: {
        fontSize: 15,
        fontWeight: '400' as const,
    },
    bodyBold: {
        fontSize: 15,
        fontWeight: '600' as const,
    },
    caption: {
        fontSize: 13,
        fontWeight: '400' as const,
    },
    small: {
        fontSize: 10,
        fontWeight: '600' as const,
    },
};

export const shadows = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
    },
    button: {
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    fab: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
};

export const borderRadius = {
    sm: 10,
    md: 12,
    lg: 14,
    xl: 16,
    xxl: 24,
    full: 999,
};