import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { UserCard } from '../src/components/UserCard';
import { API_URL } from '../src/services/api';
import { User } from '../src/types/user.type';
import { colors, spacing, shadows } from '../src/theme/colors';

export default function HomeScreen() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            if (Array.isArray(data)) setUsers(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (id: string) => {
        Alert.alert("Confirmar", "¿Eliminar usuario?", [
            { text: "Cancelar", style: "cancel" },
            {
                text: "Eliminar", style: "destructive",
                onPress: async () => {
                    try {
                        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                        fetchUsers();
                    } catch (e) {
                        Alert.alert("Error", "Fallo de red");
                    }
                }
            }
        ]);
    };

    const handleToggleStatus = async (id: string, currentStatus: boolean) => {
        const originalUsers = [...users];
        setUsers(prev => prev.map(u => u.id === id ? { ...u, isActive: !currentStatus } : u));

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isActive: !currentStatus })
            });

            if (!response.ok) throw new Error();

        } catch (error) {
            // Rollback
            setUsers(originalUsers);
            Alert.alert("Error", "No se pudo actualizar el estado");
        }
    };

    const handleEdit = (id: string) => {
        router.push({ pathname: '/user-form', params: { id: id } } as any);
    };

    useFocusEffect(useCallback(() => { fetchUsers(); }, []));

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={fetchUsers}
                        colors={[colors.primary]}
                        tintColor={colors.primary}
                    />
                }
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <UserCard
                        user={item}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        onToggleStatus={handleToggleStatus}
                        onPressCard={(id) => router.push(`/user/${id}` as any)}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="people-outline" size={60} color={colors.textDisabled} />
                        <Text style={styles.emptyText}>No hay usuarios</Text>
                    </View>
                }
            />

            {/* FAB */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/user-form') as any}
                activeOpacity={0.8}
            >
                <Ionicons name="add" size={30} color={colors.surface} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    listContent: {
        paddingBottom: 80,
        paddingTop: spacing.sm
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 50,
        gap: spacing.md
    },
    emptyText: {
        color: colors.textMuted,
        fontSize: 16
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 30,
        backgroundColor: colors.primary,
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        ...shadows.fab,
    },
});