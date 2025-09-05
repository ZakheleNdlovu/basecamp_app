import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import theme from '../theme/theme';
import { BUSINESS_INFO } from '../data/services';

export default function HomeScreen({ navigation }) {
    return (
        <ScrollView style={styles.container} contentContainerStyle={{ padding: theme.spacing(5) }}>
            <View style={styles.hero}>
                <Text style={styles.brand}>{BUSINESS_INFO.name}<Text style={{ color: '#3A86FF' }}>+</Text> Internet Cafe</Text>
                <Text style={styles.tagline}>{BUSINESS_INFO.tagline}</Text>
                <Text style={styles.location}>{BUSINESS_INFO.location}</Text>
                <TouchableOpacity
                    style={styles.cta}
                    activeOpacity={0.9}
                    onPress={() => navigation.navigate('Services')}
                >
                    <Text style={styles.ctaText}>Explore Services</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Why choose us?</Text>
                <Text style={styles.sectionTitle1}>Mission Statement</Text>
                <View style={styles.bullets}>
                    <Bullet>To empower our community by providing accessible, reliable and professional
                        internet services from basic administrative tasks to advanced technological
                        solutions</Bullet>
                </View>
                <Text style={styles.sectionTitle1}>Vision Statement</Text>
                <View style={styles.bullets}>
                    <Bullet>To be the leading internet services hub in my community, recognized for bridging the
                        technology gap and inspiring growth for individuals and businesses</Bullet>
                </View>
                <Text style={styles.sectionTitle1}>Core Values</Text>
                <View style={styles.bullets}>
                    <Bullet>Accessibility | Reliability | Customer Education | Respect | Community Focus </Bullet>
                    <Text></Text>
                </View>
                <Text style={styles.sectionTitle}>Issues we are tackling</Text>

                <Text style={styles.sectionTitle1}>Skill Gap</Text>
                <View style={styles.bullets}>
                    <Bullet>Job seekers often struggle to create professional CVs and cover letters. Small
                        businesses need web development services but they cannot afford existing
                        internet service Hubs.</Bullet>
                </View>
                <Text style={styles.sectionTitle1}>Digital divide</Text>
                <View style={styles.bullets}>
                    <Bullet>Many individuals lack reliable internet access, computers or printers at home. </Bullet>
                </View>
                <Text style={styles.sectionTitle1}>Administrative burden</Text>
                <View style={styles.bullets}>
                    <Bullet>Navigating online applications for jobs, universities and government services
                        can be complex and frustrating.  </Bullet>
                </View>
                <Text style={styles.sectionTitle1}>Lack of consolidated services</Text>
                <View style={styles.bullets}>
                    <Bullet>Customers often have to visit different locations for printing, developing a
                        website/mobile app and business registrations.   </Bullet>
                </View>
            </View>
            <View style={{ height: 100 }}></View>
        </ScrollView>
    );
}

function Bullet({ children }) {
    return (
        <View style={styles.bulletRow}>
            <View style={styles.bulletDot} />
            <Text style={styles.bulletText}>{children}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 25 },
    hero: {
        backgroundColor: theme.colors.primary,
        borderRadius: 20,
        padding: theme.spacing(6),
        ...theme.shadows.card,
    },
    brand: { color: '#fff', fontSize: 28, fontWeight: '800', marginBottom: 6 },
    tagline: { color: '#dbeafe', fontSize: 16, marginBottom: 4 },
    location: { color: '#bfdbfe', fontSize: 14, marginBottom: theme.spacing(4) },
    cta: {
        backgroundColor: theme.colors.accent,
        alignSelf: 'flex-start',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 999,
    },
    ctaText: { color: '#fff', fontWeight: '700' },
    section: { marginTop: theme.spacing(6) },
    sectionTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(3) },
    bullets: { gap: theme.spacing(2) },
    bulletRow: { flexDirection: 'row', alignItems: 'center', marginBottom: theme.spacing(2) },
    bulletDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.primary, marginRight: 10 },
    bulletText: { color: theme.colors.muted, fontSize: 14 },
    sectionTitle1: { fontSize: 18, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(3), alignSelf: 'center', textDecorationLine: 'underline' },
});