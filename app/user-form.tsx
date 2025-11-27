import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { API_URL } from '../src/services/api';
import { Ionicons } from '@expo/vector-icons';

export default function UserFormScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams(); // Capturamos el ID si viene de "Editar"

    const isEditing = !!id; // Booleano: ¿Estamos editando?

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(isEditing); // Loading inicial solo si editamos

    // 1. EFECTO PARA CARGAR DATOS SI ES EDICIÓN
    useEffect(() => {
        if (isEditing) {
            const fetchUser = async () => {
                try {
                    const response = await fetch(`${API_URL}/${id}`);
                    if (response.ok) {
                        const data = await response.json();
                        setName(data.name);
                        setEmail(data.email);
                    } else {
                        Alert.alert("Error", "No se pudo cargar el usuario");
                        router.back();
                    }
                } catch (e) {
                    Alert.alert("Error", "Error de conexión");
                } finally {
                    setIsFetching(false);
                }
            };
            fetchUser();
        }
    }, [id]);

    const handleSave = async () => {
        if (!name.trim() || !email.trim()) return Alert.alert('Atención', 'Completa todos los campos');

        setIsLoading(true);
        try {
            // 2. LÓGICA DINÁMICA: POST (Crear) o PUT (Actualizar)
            const url = isEditing ? `${API_URL}/${id}` : API_URL;
            const method = isEditing ? 'PUT' : 'POST';

            // Si editamos, enviamos solo lo necesario (aunque el backend acepta todo)
            const body = isEditing
                ? { name, email }
                : { name, email, isActive: true };

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await response.json();

            if (response.ok) {
                // Feedback sutil y volver
                router.back();
            } else {
                // Aquí sale tu error 409 del backend si duplicas email
                Alert.alert('Error', data.message || 'Algo salió mal');
            }
        } catch (error) {
            Alert.alert('Error', 'Fallo de conexión con el servidor');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#2196f3" /></View>;
    }

    return (
        <View style={styles.container}>
            {/* Título dinámico en el Header */}
            <Stack.Screen options={{ title: isEditing ? 'Editar Usuario' : 'Crear Usuario' }} />

            <View style={styles.formCard}>
                <Text style={styles.label}>Nombre Completo</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="person-outline" size={20} color="#9CA3AF" style={styles.icon} />
                    <TextInput
                        style={styles.input}
                        value={name}
                        onChangeText={setName}
                        placeholder="Ej. Jorge Rosero"
                        placeholderTextColor="#D1D5DB"
                    />
                </View>

                <Text style={styles.label}>Correo Electrónico</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="mail-outline" size={20} color="#9CA3AF" style={styles.icon} />
                    <TextInput
                        style={[styles.input, isEditing && styles.disabledInput]} // Estilo visual si quisieras bloquear email
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Ej. jorge@test.com"
                        placeholderTextColor="#D1D5DB"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <TouchableOpacity
                    style={styles.btn}
                    onPress={handleSave}
                    activeOpacity={0.8}
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.btnText}>
                            {isEditing ? 'ACTUALIZAR DATOS' : 'GUARDAR USUARIO'}
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#F9FAFB' }, // Fondo gris muy claro
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    formCard: {
        backgroundColor: 'white',
        padding: 24,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 5,
    },
    label: { fontSize: 14, fontWeight: '600', marginBottom: 8, color: '#374151', marginLeft: 4 },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        marginBottom: 20,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: 'transparent'
    },
    icon: { marginRight: 8 },
    input: {
        flex: 1,
        paddingVertical: 16,
        fontSize: 16,
        color: '#1F2937',
    },
    disabledInput: { color: '#9CA3AF' },
    btn: {
        backgroundColor: '#2563EB', // Azul moderno
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    btnText: { color: 'white', fontWeight: '700', fontSize: 16, letterSpacing: 0.5 },
});