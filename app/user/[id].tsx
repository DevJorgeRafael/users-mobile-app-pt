import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { API_URL } from '../../src/services/api';
import { Ionicons } from '@expo/vector-icons'; // <--- Importamos los íconos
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

    if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#f4511e" /></View>;
    if (!user) return <View style={styles.center}><Text>Usuario no encontrado</Text></View>;

    // AQUI ESTÁ EL RETURN QUE ME PEDISTE:
    return (
        <View style={styles.container}>
            {/* Título dinámico en la barra superior */}
            <Stack.Screen options={{ title: user.name }} />

            <View style={styles.card}>
                <View style={styles.header}>
                    {/* AVATAR: Aquí cambiamos el texto por el ÍCONO */}
                    <View style={[styles.avatar, { backgroundColor: user.isActive ? '#4caf50' : '#f44336' }]}>
                        <Ionicons name="person" size={30} color="white" />
                    </View>

                    <View>
                        <Text style={styles.name}>{user.name}</Text>
                        <Text style={styles.status}>{user.isActive ? 'Activo' : 'Inactivo'}</Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Email:</Text>
                    <Text style={styles.value}>{user.email}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>ID:</Text>
                    <Text style={styles.value}>{user.id}</Text>
                </View>

                <View style={styles.infoRow}>
                    <Text style={styles.label}>Creado:</Text>
                    <Text style={styles.value}>{new Date(user.createdAt).toLocaleString()}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f4f4f4' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    card: { backgroundColor: 'white', borderRadius: 12, padding: 20, elevation: 3 },
    header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    avatar: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
    name: { fontSize: 22, fontWeight: 'bold', color: '#333' },
    status: { color: '#666' },
    divider: { height: 1, backgroundColor: '#eee', marginBottom: 20 },
    infoRow: { marginBottom: 15 },
    label: { fontSize: 14, color: '#999', marginBottom: 4 },
    value: { fontSize: 16, color: '#333' },
});