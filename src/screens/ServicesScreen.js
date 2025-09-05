import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import theme from '../theme/theme';
import { SERVICES, TIERS } from '../data/services';
import ServiceCard from '../components/ServiceCard';


export default function ServicesScreen({ navigation }) {
    const [activeTier, setActiveTier] = useState(null); // null = all


    const filtered = useMemo(() => {
        if (!activeTier) return SERVICES;
        return SERVICES.filter(s => s.tier === activeTier);
    }, [activeTier]);


    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ padding: theme.spacing(5) }}>
                <Text style={styles.title}>Our Services</Text>
                <View style={styles.filterRow}>
                    <TierPill label="All" active={!activeTier} onPress={() => setActiveTier(null)} />
                    {TIERS.map(t => (
                        <TierPill key={t.id} label={`Tier ${t.id}`} active={activeTier === t.id} onPress={() => setActiveTier(t.id)} />
                    ))}
                </View>


                <View style={{ marginTop: theme.spacing(4) }}>
                    {filtered.map(svc => (
                        <ServiceCard
                            key={svc.id}
                            title={svc.title}
                            description={svc.description}
                            tier={svc.tier}
                            onPress={() => navigation.navigate('ServiceDetail', { serviceId: svc.id, title: svc.title })}
                        />
                    ))}
                </View>
                <View style={{ height: 100 }}></View>
            </ScrollView>
        </View>
    );
}


function TierPill({ label, active, onPress }) {
    return (
        <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={[styles.tierPill, active && styles.tierPillActive]}>
            <Text style={[styles.tierPillText, active && styles.tierPillTextActive]}>{label}</Text>
        </TouchableOpacity>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: theme.colors.background, paddingTop: 25 },
    title: { fontSize: 22, fontWeight: '800', color: theme.colors.text, marginBottom: theme.spacing(3) },
    filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing(2) },
    tierPill: {
        borderRadius: 999,
        paddingVertical: 8,
        paddingHorizontal: 14,
        borderWidth: 1,
        borderColor: theme.colors.primary,
        backgroundColor: '#fff',
    },
    tierPillActive: { backgroundColor: theme.colors.primary },
    tierPillText: { color: theme.colors.primary, fontWeight: '700' },
    tierPillTextActive: { color: '#fff' },
});