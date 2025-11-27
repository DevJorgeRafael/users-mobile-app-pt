import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { User } from '../types/user.type';

interface UserCardProps {
    user: User;
    onDelete: (id: string) => void;
    onEdit: (id: string) => void;
    onToggleStatus: (id: string, currentStatus: boolean) => void;
    onPressCard: (id: string) => void;
}

export const UserCard = ({ user, onDelete, onEdit, onToggleStatus, onPressCard }: UserCardProps) => {
    return (
        <TouchableOpacity
            style={styles.cardContainer}
            activeOpacity={0.7}
            onPress={() => onPressCard(user.id)}
        >
            <View style={styles.cardContent}>
                {/* --- IZQUIERDA: AVATAR E INFO --- */}
                <View style={styles.leftSection}>
                    <View style={[styles.avatar, { backgroundColor: user.isActive ? '#E8F5E9' : '#FFEBEE' }]}>
                        <Ionicons
                            name="person"
                            size={20}
                            color={user.isActive ? '#2E7D32' : '#C62828'}
                        />
                    </View>

                    <View style={styles.textContainer}>
                        <Text style={styles.name} numberOfLines={1}>{user.name}</Text>
                        <Text style={styles.email} numberOfLines={1}>{user.email}</Text>
                    </View>
                </View>

                {/* --- DERECHA: SWITCH --- */}
                <Switch
                    trackColor={{ false: "#E0E0E0", true: "#A5D6A7" }}
                    thumbColor={user.isActive ? "#4CAF50" : "#f4f3f4"}
                    onValueChange={() => onToggleStatus(user.id, user.isActive)}
                    value={user.isActive}
                    style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }} // Hacemos el switch más sutil
                />
            </View>

            {/* --- FOOTER: ACCIONES (Solo Iconos Limpios) --- */}
            <View style={styles.footer}>
                <Text style={styles.date}>{new Date(user.createdAt).toLocaleDateString()}</Text>

                <View style={styles.actions}>
                    <TouchableOpacity
                        onPress={() => onEdit(user.id)}
                        style={[styles.actionBtn, { backgroundColor: '#F3F4F6' }]}
                    >
                        <Ionicons name="create-outline" size={18} color="#374151" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onDelete(user.id)}
                        style={[styles.actionBtn, { backgroundColor: '#FEF2F2', marginLeft: 8 }]}
                    >
                        <Ionicons name="trash-outline" size={18} color="#EF4444" />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: 'white',
        borderRadius: 16, // Bordes más redondeados (Moderno)
        padding: 16,
        marginHorizontal: 20, // Más margen lateral
        marginBottom: 16,
        // Sombra suave estilo iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05, // Sombra muy sutil
        shadowRadius: 10,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F3F4F6' // Borde gris casi invisible
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 12, // Cuadrado redondeado (Squircle)
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    textContainer: {
        flex: 1,
        marginRight: 10,
    },
    name: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1F2937', // Gris oscuro, no negro puro
        letterSpacing: 0.3,
    },
    email: {
        fontSize: 13,
        color: '#6B7280', // Gris medio
        marginTop: 2,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
    date: {
        fontSize: 11,
        color: '#9CA3AF',
        fontWeight: '500',
    },
    actions: {
        flexDirection: 'row',
    },
    actionBtn: {
        width: 32,
        height: 32,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
});