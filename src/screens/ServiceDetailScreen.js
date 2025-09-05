import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import theme from '../theme/theme';
import { SERVICES } from '../data/services';


export default function ServiceDetailScreen({ route }) {
    const { serviceId } = route.params || {};
    const service = useMemo(() => SERVICES.find(s => s.id === serviceId), [serviceId]);


    if (!service) {
        return (
            <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
                <Text style={{ color: theme.colors.muted }}>Service not found.</Text>
            </View>
        );
    }


    const handleEnquire = () => {
        Alert.alert('Enquiry sent', 'Thanks! We will contact you shortly.');
    };


    if (service.title.toLowerCase() === 'high speed internet') {
        return (
            <ScrollView style={styles.container} contentContainerStyle={{ padding: theme.spacing(5) }}>
                <View style={styles.headerCard}>
                    <View style={styles.badge}><Text style={styles.badgeText}>Tier {service.tier}</Text></View>
                    <Text style={styles.title}>{service.title}</Text>
                    <Text style={styles.desc}>{service.description}</Text>
                    <TouchableOpacity onPress={handleEnquire} style={styles.cta} activeOpacity={0.9}>
                        <Text style={styles.ctaText}>Enquire</Text>
                    </TouchableOpacity>
                </View>


                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>What’s included</Text>
                    <Text style={styles.sectionBody}>1</Text>
                </View>
            </ScrollView>
        );
    }
    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: theme.spacing(5) }}>
            <View style={styles.headerCard}>
                <View style={styles.badge}><Text style={styles.badgeText}>Tier {service.tier}</Text></View>
                <Text style={styles.title}>{service.title}</Text>
                <Text style={styles.desc}>{service.description}</Text>
                <TouchableOpacity onPress={handleEnquire} style={styles.cta} activeOpacity={0.9}>
                    <Text style={styles.ctaText}>Enquire</Text>
                </TouchableOpacity>
            </View>


            <View style={styles.section}>
                <Text style={styles.sectionTitle}>What’s included</Text>
                <Text style={styles.sectionBody}>This service can be tailored to students, job seekers, entrepreneurs and small businesses. Pricing varies by scope and turnaround time. Visit us in‑store for a quote.</Text>
            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background },
    headerCard: { backgroundColor: '#fff', borderRadius: 20, padding: theme.spacing(6), borderWidth: 1, borderColor: theme.colors.border, ...theme.shadows.card },
    badge: { alignSelf: 'flex-start', backgroundColor: theme.colors.primary, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 999, marginBottom: theme.spacing(2) },
    badgeText: { color: '#fff', fontWeight: '700', fontSize: 12 },
    title: { fontSize: 22, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(2) },
    desc: { fontSize: 14, color: theme.colors.muted, marginBottom: theme.spacing(4) },
    cta: { backgroundColor: theme.colors.accent, alignSelf: 'flex-start', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 999 },
    ctaText: { color: '#fff', fontWeight: '700' },
    section: { marginTop: theme.spacing(6) },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(2) },
    sectionBody: { color: theme.colors.muted, fontSize: 14 },
});