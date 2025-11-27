import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { UserCard } from '../src/components/UserCard'; // <--- IMPORTAMOS TU NUEVO CARD
import { API_URL } from '../src/services/api';
import { User } from '../src/types/user.type';

export default function HomeScreen() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);

    // --- 1. GET (Listar) ---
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

    // --- 2. DELETE (Borrar) ---
    const handleDelete = (id: string) => {
        Alert.alert("Confirmar", "¿Eliminar usuario?", [
            { text: "Cancelar", style: "cancel" },
            {
                text: "Eliminar", style: "destructive",
                onPress: async () => {
                    try {
                        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                        fetchUsers(); // Recargamos la lista
                    } catch (e) { Alert.alert("Error", "Fallo de red"); }
                }
            }
        ]);
    };

    // --- 3. PUT (Cambiar Estado con el Switch) ---
    const handleToggleStatus = async (id: string, currentStatus: boolean) => {
        // Optimistic UI: Cambiamos visualmente primero para que se sienta rápido
        const originalUsers = [...users];
        setUsers(prev => prev.map(u => u.id === id ? { ...u, isActive: !currentStatus } : u));

        try {
            // Enviamos solo el campo que cambió
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isActive: !currentStatus }) // Invertimos el estado
            });

            if (!response.ok) throw new Error();

        } catch (error) {
            // Si falla, revertimos el cambio visual (Rollback)
            setUsers(originalUsers);
            Alert.alert("Error", "No se pudo actualizar el estado");
        }
    };

    // --- 4. Navegación a Editar ---
    const handleEdit = (id: string) => {
        // Pasamos el ID como parámetro a la pantalla de crear
        router.push({ pathname: '/user-form', params: { id: id } } as any);
    };

    useFocusEffect(useCallback(() => { fetchUsers(); }, []));

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={(item) => item.id}
                refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchUsers} />}
                contentContainerStyle={{ paddingBottom: 80, paddingTop: 10 }}
                // AQUÍ USAMOS TU COMPONENTE NUEVO:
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
                    <View style={styles.center}>
                        <Ionicons name="people-outline" size={50} color="#ccc" />
                        <Text style={{ color: '#999' }}>No hay usuarios</Text>
                    </View>
                }
            />

            {/* FAB */}
            <TouchableOpacity style={styles.fab} onPress={() => router.push('/user-form') as any}>
                <Ionicons name="add" size={30} color="white" />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f5f5f5' },
    center: { alignItems: 'center', marginTop: 50 },
    fab: {
        position: 'absolute', right: 20, bottom: 30, backgroundColor: '#2196f3',
        width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5,
    },
});