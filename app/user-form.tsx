import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { API_URL } from '../src/services/api';
import { colors, spacing, shadows, borderRadius, typography } from '../src/theme/colors';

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

    const handlePhoneChange = (text: string) => {
        // Si está completamente vacío, lo permitimos
        if (text === '') {
            setPhone('');
            return;
        }

        // Si comienza a escribir, aseguramos que empiece con '+'
        if (!text.startsWith('+')) {
            text = '+' + text.replace(/\+/g, '');
        }

        // Validación estricta: Solo permite números después del '+'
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

            const body: any = {
                name,
                email,
                phoneNumber: phone.trim() ? phone.trim() : null,
                address: address.trim() || null,
            };

            if (!isEditing) {
                body.isActive = true;
            }

            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });

            const data = await response.json();

            if (response.ok) {
                Alert.alert(
                    "¡Éxito!",
                    isEditing ? "Usuario actualizado correctamente" : "Usuario creado correctamente",
                    [{ text: "OK", onPress: () => router.back() }]
                );
            } else {
                Alert.alert('Atención', data.message || 'Ocurrió un error al guardar');
            }
        } catch (error) {
            Alert.alert('Error', 'Fallo de conexión con el servidor');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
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
                        <Ionicons
                            name={isEditing ? "create" : "person-add"}
                            size={32}
                            color={colors.primary}
                        />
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
                        <Text style={styles.label}>
                            Nombre Completo <Text style={styles.required}>*</Text>
                        </Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="person-outline" size={20} color={colors.icon} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Ej. María Perez"
                                placeholderTextColor={colors.textPlaceholder}
                            />
                        </View>
                    </View>

                    {/* EMAIL */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>
                            Correo Electrónico <Text style={styles.required}>*</Text>
                        </Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="mail-outline" size={20} color={colors.icon} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="Ej. maria@empresa.com"
                                placeholderTextColor={colors.textPlaceholder}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                editable={true}
                            />
                        </View>
                    </View>

                    {/* TELÉFONO */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Teléfono (Opcional)</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="call-outline" size={20} color={colors.icon} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={phone}
                                onChangeText={handlePhoneChange}
                                placeholder="Ej. +593 99 123 4567"
                                placeholderTextColor={colors.textPlaceholder}
                                keyboardType="phone-pad"
                            />
                        </View>
                    </View>

                    {/* DIRECCIÓN */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Dirección (Opcional)</Text>
                        <View style={styles.inputContainer}>
                            <Ionicons name="location-outline" size={20} color={colors.icon} style={styles.icon} />
                            <TextInput
                                style={styles.input}
                                value={address}
                                onChangeText={setAddress}
                                placeholder="Ej. Av. Amazonas Y ..."
                                placeholderTextColor={colors.textPlaceholder}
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
                            <ActivityIndicator color={colors.surface} />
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
    scrollContainer: {
        flexGrow: 1,
        padding: spacing.xl,
        backgroundColor: colors.background
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },

    header: {
        alignItems: 'center',
        marginBottom: spacing.xxl
    },
    iconCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primaryBg,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.md
    },
    headerTitle: {
        ...typography.subtitle,
        color: colors.textSecondary,
        marginBottom: 4
    },
    headerSubtitle: {
        ...typography.caption,
        fontSize: 14,
        color: colors.textMuted,
        textAlign: 'center',
        paddingHorizontal: spacing.xl
    },

    formCard: {
        backgroundColor: colors.surface,
        padding: spacing.xxl,
        borderRadius: borderRadius.xxl,
        ...shadows.card,
    },
    inputGroup: {
        marginBottom: spacing.lg
    },
    label: {
        ...typography.caption,
        fontWeight: '600',
        marginBottom: spacing.sm,
        color: colors.textSecondary,
        marginLeft: 4
    },
    required: {
        color: colors.error
    },

    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        borderRadius: borderRadius.md,
        paddingHorizontal: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        height: 50
    },
    icon: {
        marginRight: spacing.sm
    },
    input: {
        flex: 1,
        ...typography.body,
        color: colors.textSecondary,
        height: '100%'
    },

    btn: {
        backgroundColor: colors.primary,
        paddingVertical: spacing.lg,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        marginTop: spacing.md,
        ...shadows.button,
    },
    btnText: {
        color: colors.surface,
        fontWeight: '700',
        fontSize: 15,
        letterSpacing: 0.5
    },
});