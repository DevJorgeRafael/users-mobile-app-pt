import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, ScrollView } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { API_URL } from '../../src/services/api';
import { Ionicons } from '@expo/vector-icons';
import { User } from '../../src/types/user.type';

export default function UserDetailScreen() {
    const { id } = useLocalSearchParams();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOne = async () => {
            try {
                console.log('Obteniendo detalle de:', id);
                const response = await fetch(`${API_URL}/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setUser(data);
                } else {
                    Alert.alert("Error", "Usuario no encontrado");
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchOne();
    }, [id]);

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#3B82F6" /></View>;
    if (!user) return <View style={styles.center}><Text>Usuario no encontrado</Text></View>;

    const statusColor = user.isActive ? '#10B981' : '#EF4444';
    const statusIcon = user.isActive ? 'checkmark-circle' : 'ban';

    return (
        <ScrollView style={styles.container}>
            <Stack.Screen options={{ title: 'Detalle de Usuario' }} />

            {/* HEADER CARD */}
            <View style={styles.card}>
                <View style={styles.header}>
                    <View style={[styles.avatar, { backgroundColor: user.isActive ? '#D1FAE5' : '#FEE2E2' }]}>
                        <Ionicons name="person" size={40} color={statusColor} />
                    </View>
                    <View style={styles.headerText}>
                        <Text style={styles.name}>{user.name}</Text>
                        <View style={styles.badgeContainer}>
                            <Ionicons name={statusIcon} size={16} color={statusColor} />
                            <Text style={[styles.status, { color: statusColor }]}>
                                {user.isActive ? 'ACTIVO' : 'INACTIVO'}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            {/* INFO CARD */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Información de Contacto</Text>

                <InfoItem icon="mail-outline" label="Email" value={user.email} />

                {user.phoneNumber && (
                    <InfoItem icon="call-outline" label="Teléfono" value={user.phoneNumber} />
                )}

                {user.address && (
                    <InfoItem icon="location-outline" label="Dirección" value={user.address} />
                )}
            </View>

            {/* METADATA CARD */}
            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Auditoría</Text>

                <InfoItem icon="key-outline" label="ID" value={user.id} isCode />
                <InfoItem icon="shield-checkmark-outline" label="Rol" value={user.roles || 'USER'} />

                <InfoItem
                    icon="calendar-outline"
                    label="Creado"
                    value={new Date(user.createdAt).toLocaleString()}
                />

                <InfoItem
                    icon="time-outline"
                    label="Última Actualización"
                    value={new Date(user.updatedAt).toLocaleString()}
                />
            </View>
        </ScrollView>
    );
}

// Componente Helper para filas limpias
const InfoItem = ({ icon, label, value, isCode = false }: any) => (
    <View style={styles.infoRow}>
        <View style={styles.iconContainer}>
            <Ionicons name={icon} size={20} color="#6B7280" />
        </View>
        <View style={styles.infoContent}>
            <Text style={styles.label}>{label}</Text>
            <Text style={[styles.value, isCode && styles.codeValue]}>{value}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6', padding: 16 },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    header: { flexDirection: 'row', alignItems: 'center' },
    avatar: {
        width: 70, height: 70, borderRadius: 35,
        justifyContent: 'center', alignItems: 'center', marginRight: 16
    },
    headerText: { flex: 1 },
    name: { fontSize: 22, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
    badgeContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    status: { fontSize: 14, fontWeight: '700', letterSpacing: 0.5 },

    sectionTitle: {
        fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 16,
        borderBottomWidth: 1, borderBottomColor: '#F3F4F6', paddingBottom: 8
    },

    infoRow: { flexDirection: 'row', marginBottom: 16 },
    iconContainer: { width: 30, paddingTop: 2 },
    infoContent: { flex: 1 },
    label: { fontSize: 13, color: '#9CA3AF', marginBottom: 2 },
    value: { fontSize: 16, color: '#1F2937' },
    codeValue: { fontFamily: 'monospace', fontSize: 13, color: '#6B7280' },
});