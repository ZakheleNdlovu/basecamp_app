import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import theme from '../theme/theme';


export default function ServiceCard({ title, description, tier, onPress }) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.card} activeOpacity={0.9}>
            <View style={styles.tierBadge}>
                <Text style={styles.tierText}>Tier {tier}</Text>
            </View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.desc}>{description}</Text>
            <View style={styles.ctaRow}>
                <Text style={styles.ctaText}>View details</Text>
            </View>
        </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: theme.colors.surface,
        borderRadius: 16,
        padding: theme.spacing(4),
        marginBottom: theme.spacing(4),
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: theme.colors.text,
        marginBottom: theme.spacing(2),
    },
    desc: {
        fontSize: 14,
        color: theme.colors.muted,
    },
    ctaRow: {
        marginTop: theme.spacing(3),
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    ctaText: {
        color: theme.colors.accent,
        fontWeight: '600',
    },
    tierBadge: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.primary,
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 999,
        marginBottom: theme.spacing(2),
    },
    tierText: { color: '#fff', fontWeight: '700', fontSize: 12 },
});