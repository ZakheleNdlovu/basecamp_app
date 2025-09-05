import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity } from 'react-native';
import theme from '../theme/theme';
import { BUSINESS_INFO } from '../data/services';

export default function ContactScreen() {
    const openEmail = () => Linking.openURL(`mailto:${BUSINESS_INFO.email}`);
    const call = () => Linking.openURL(`tel:${BUSINESS_INFO.phone}`);

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: theme.spacing(5) }}>
            <Text style={styles.title}>Contact Us</Text>
            <View style={styles.card}>
                <Text style={styles.label}>Location</Text>
                <Text style={styles.value}>{BUSINESS_INFO.location}</Text>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{BUSINESS_INFO.email}</Text>
                <Text style={styles.label}>Phone</Text>
                <Text style={styles.value}>{BUSINESS_INFO.phone}</Text>
                <Text style={styles.label}>Hours</Text>
                <Text style={styles.value}>{BUSINESS_INFO.hours}</Text>

                <View style={styles.row}>
                    <Pill onPress={openEmail} text="Email us" />
                    <Pill onPress={call} text="Call us" />
                </View>
            </View>
        </ScrollView>
    );
}

function Pill({ text, onPress }) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={styles.pill}>
            <Text style={styles.pillText}>{text}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 25 },
    title: { fontSize: 22, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(3), paddingHorizontal: theme.spacing(5), paddingTop: theme.spacing(5) },
    card: { backgroundColor: '#fff', borderRadius: 20, padding: theme.spacing(6), borderWidth: 1, borderColor: theme.colors.border, ...theme.shadows.card },
    label: { color: theme.colors.muted, marginTop: theme.spacing(3), fontSize: 12 },
    value: { color: theme.colors.text, fontWeight: '700', fontSize: 16, marginTop: 4 },
    row: { flexDirection: 'row', gap: theme.spacing(2), marginTop: theme.spacing(4) },
    pill: { backgroundColor: theme.colors.primary, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999 },
    pillText: { color: '#fff', fontWeight: '700' },
});