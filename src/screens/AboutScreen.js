import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import theme from '../theme/theme';
import { BUSINESS_INFO } from '../data/services';


export default function AboutScreen() {

    const openEmail = () => Linking.openURL(`mailto:${BUSINESS_INFO.email}`);
    const call = () => Linking.openURL(`tel:${BUSINESS_INFO.phone}`);

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: theme.spacing(5) }}>
            <Text style={styles.title}>About Basecamp+</Text>
            <View style={styles.card}>
                <Text style={styles.body}>Basecamp+ is a start‑up located in Chief Albert Luthuli, Benoni. We provide a comprehensive suite of digital and administrative services for students, job seekers, entrepreneurs and small businesses.</Text>
                <Text style={[styles.body, { marginTop: theme.spacing(2) }]}>From core services like high‑speed internet, photocopying and printing to high‑value support including CV typing, online application assistance, business registration, and web/mobile app development — we’re your local solution hub.</Text>
            </View>
            <View style={[styles.card, { marginTop: theme.spacing(4) }]}>
                <Text style={styles.subtitle}>Our Tiers</Text>
                <Text style={styles.body1}>Tier 1: Core & Access Services</Text>
                <Text style={styles.bullet}>• High Speed Internet, Photocopying, Printing</Text>
                <Text style={styles.bullet}>• CV Typing & Professional Formatting</Text>
                <Text style={styles.bullet}>• Assistance with Online Applications (Jobs, Universities, Grants, Government)</Text>
                <Text style={styles.bullet}>• PC Software Installation</Text>
                <Text style={[styles.body1, { marginTop: theme.spacing(2) }]}>Tier 2: Professional & Advisory</Text>
                <Text style={styles.bullet}>• LinkedIn Profile Optimization</Text>
                <Text style={styles.bullet}>• Cover & Motivational Letters</Text>
                <Text style={[styles.body1, { marginTop: theme.spacing(2) }]}>Tier 3: Advanced Tech Services</Text>
                <Text style={styles.bullet}>• Website Design & Development (Portfolio, E‑commerce, Advertisement)</Text>
                <Text style={styles.bullet}>• Mobile App Development (Basic cross‑platform)</Text>
                <Text style={styles.bullet}>• Database Management & Setup (MySQL, MongoDB)</Text>
                <Text style={styles.bullet}>• Social Media Setup & Management for SMEs</Text>
            </View>
            <View style={{ height: 18 }}></View>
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
            <View style={{ height: 100 }}></View>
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
    title: { fontSize: 22, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(3) },
    subtitle: { fontSize: 16, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(2) },
    card: { backgroundColor: '#fff', borderRadius: 20, padding: theme.spacing(6), borderWidth: 1, borderColor: theme.colors.border, ...theme.shadows.card },
    body: { color: theme.colors.muted, fontSize: 14, lineHeight: 20 },
    body1: { color: 'black', fontSize: 14, lineHeight: 20, fontWeight: 'bold' },
    bullet: { color: theme.colors.muted, fontSize: 14, marginLeft: 8, marginTop: 4 },
    pill: { backgroundColor: theme.colors.primary, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999 },
    label: { color: theme.colors.muted, marginTop: theme.spacing(3), fontSize: 12 },
    value: { color: theme.colors.text, fontWeight: '700', fontSize: 16, marginTop: 4 },
    row: { flexDirection: 'row', gap: theme.spacing(2), marginTop: theme.spacing(4) },
    pillText: { color: '#fff', fontWeight: '700' },
});