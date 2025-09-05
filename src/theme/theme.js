const colors = {
    primary: '#142758ff', // Navy
    primaryDark: '#071a31',
    accent: '#3A86FF', // Bright accent
    background: '#F7F9FC',
    surface: '#FFFFFF',
    text: '#142758ff',
    muted: '#4b4e53ff',
    border: '#E5E7EB',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
};


const spacing = (n) => 4 * n;


const shadows = {
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 2,
    },
};


export default { colors, spacing, shadows };