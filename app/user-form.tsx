import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../src/services/api';

export default function UserFormScreen() {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const isEditing = !!id;

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(isEditing);

    // LÓGICA SOLICITADA PARA EL TELÉFONO
    const handlePhoneChange = (text: string) => {
        // 1. Si está completamente vacío, lo permitimos
        if (text === '') {
            setPhone('');
            return;
        }

        // 2. Si comienza a escribir, aseguramos que empiece con '+'
        if (!text.startsWith('+')) {
            text = '+' + text.replace(/\+/g, '');
        }

        // 3. Validación estricta: Solo permite números después del '+'
        const isValid = /^\+[0-9]*$/.test(text);

        if (!isValid) {
            Alert.alert("Error de formato", "El campo teléfono solo admite números después del símbolo '+'");
            return;
        }

        setPhone(text);
    };

    // Cargar datos si es edición
    useEffect(() => {
        if (isEditing) {
            const fetchUser = async () => {
                try {
                    const response = await fetch(`${API_URL}/${id}`);
                    if (response.ok) {
                        const data = await response.json();
                        setName(data.name);
                        setEmail(data.email);
                        setPhone(data.phoneNumber || '');
                        setAddress(data.address || '');
                    } else {
                        Alert.alert("Error", "No se pudo cargar el usuario");
                        router.back();
                    }
                } catch (e) {
                    Alert.alert("Error", "Error de conexión");
                    router.back();
                } finally {
                    setIsFetching(false);
                }
            };
            fetchUser();
        }
    }, [id]);

    const handleSave = async () => {
        if (!name.trim() || !email.trim()) {
            return Alert.alert('Campos requeridos', 'Nombre y Email son obligatorios');
        }

        setIsLoading(true);
        try {
            const url = isEditing ? `${API_URL}/${id}` : API_URL;
            const method = isEditing ? 'PUT' : 'POST';

            // Preparamos el body dinámicamente
            const body: any = {
                name,
                email,
                phoneNumber: phone.trim() ? phone.trim() : null, // Si está vacío o solo espacios, enviar null
                address: address.trim() || null,
            };

            if (!isEditing) {
                body.isActive = true; // Solo al crear asignamos activo por defecto
            }

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await response.json();
            console.log(response)

            if (response.ok) {
                Alert.alert(
                    "¡Éxito!",
                    isEditing ? "Usuario actualizado correctamente" : "Usuario creado correctamente",
                    [{ text: "OK", onPress: () => router.back() }]
                );
            } else {
                // Aquí mostramos el mensaje bonito del backend (409 Conflict, etc)
                console.log(data);
                Alert.alert('Atención', data.message || 'Ocurrió un error al guardar');
            }
        } catch (error) {
            Alert.alert('Error', 'Fallo de conexión con el servidor');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return <View style={styles.center}><ActivityIndicator size="large" color="#2563EB" /></View>;
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <Stack.Screen options={{ title: isEditing ? 'Editar Perfil' : 'Nuevo Usuario' }} />

                <View style={styles.header}>
                    <View style={styles.iconCircle}>
                        <Ionicons name={isEditing ? "create" : "person-add"} size={32} color="#2563EB" />
                    </View>
                    <Text style={styles.headerTitle}>
                        {isEditing ? 'Actualizar Información' : 'Registrar Usuario'}
                    </Text>
                    <Text style={styles.headerSubtitle}>
                        {isEditing ? 'Modifica los datos del usuario existente' : 'Completa el formulario para agregar un nuevo usuario'}
                    </Text>
                </View>

                <View style={styles.formCard}>

                    {/* NOMBRE */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nombre Completo <Text style={styles.required}>*</Text></Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="person-outline" size={20} color="#9CA3AF" style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Ej. María Perez"
                                placeholderTextColor="#D1D5DB"
                            />
                        </View>
                    </View>

                    {/* EMAIL */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Correo Electrónico <Text style={styles.required}>*</Text></Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="mail-outline" size={20} color="#9CA3AF" style={styles.icon} />
                            <TextInput
                                style={[styles.input, isEditing && styles.disabledInput]}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="Ej. maria@empresa.com"
                                placeholderTextColor="#D1D5DB"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                editable={true} // Permitimos editar email, el backend validará si ya existe otro
                            />
                        </View>
                    </View>

                    {/* TELÉFONO */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Teléfono (Opcional)</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="call-outline" size={20} color="#9CA3AF" style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={phone}
                                onChangeText={handlePhoneChange}
                                placeholder="Ej. +593 99 123 4567"
                                placeholderTextColor="#D1D5DB"
                                keyboardType="phone-pad"
                            />
                        </View>
                    </View>

                    {/* DIRECCIÓN */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Dirección (Opcional)</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="location-outline" size={20} color="#9CA3AF" style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={address}
                                onChangeText={setAddress}
                                placeholder="Ej. Av. Amazonas Y ..."
                                placeholderTextColor="#D1D5DB"
                                numberOfLines={1}
                                multiline={false}
                            />
                        </View>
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
                                {isEditing ? 'GUARDAR CAMBIOS' : 'CREAR USUARIO'}
                            </Text>
                        )}
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: { flexGrow: 1, padding: 20, backgroundColor: '#F3F4F6' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },

    header: { alignItems: 'center', marginBottom: 24 },
    iconCircle: {
        width: 60, height: 60, borderRadius: 30, backgroundColor: '#DBEAFE',
        justifyContent: 'center', alignItems: 'center', marginBottom: 12
    },
    headerTitle: { fontSize: 20, fontWeight: '800', color: '#1F2937', marginBottom: 4 },
    headerSubtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center', paddingHorizontal: 20 },

    formCard: {
        backgroundColor: 'white',
        padding: 24,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 4,
    },
    inputGroup: { marginBottom: 16 },
    label: { fontSize: 13, fontWeight: '600', marginBottom: 8, color: '#374151', marginLeft: 4 },
    required: { color: '#EF4444' },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        height: 50
    },
    icon: { marginRight: 10 },
    input: {
        flex: 1,
        fontSize: 15,
        color: '#1F2937',
        height: '100%'
    },
    disabledInput: { color: '#6B7280', backgroundColor: '#F3F4F6' }, // Opcional si quisieras deshabilitar

    btn: {
        backgroundColor: '#2563EB',
        paddingVertical: 16,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 12,
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    btnText: { color: 'white', fontWeight: '700', fontSize: 15, letterSpacing: 0.5 },
});