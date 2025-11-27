import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, Platform } from 'react-native';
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
    // Colores dinámicos según estado
    const statusColor = user.isActive ? '#10B981' : '#EF4444'; // Verde Esmeralda vs Rojo
    const bgStatusColor = user.isActive ? '#D1FAE5' : '#FEE2E2'; // Fondo suave

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.9}
            onPress={() => onPressCard(user.id)}
        >
            {/* Barra lateral de estado (Indicador visual rápido) */}
            <View style={[styles.statusBar, { backgroundColor: statusColor }]} />

            <View style={styles.content}>
                {/* --- CABECERA: Avatar + Nombre + Switch --- */}
                <View style={styles.headerRow}>
                    <View style={styles.identityContainer}>
                        <View style={[styles.avatar, { backgroundColor: bgStatusColor }]}>
                            <Text style={[styles.initials, { color: statusColor }]}>
                                {user.name.charAt(0).toUpperCase()}
                            </Text>
                        </View>

                        <View style={styles.textInfo}>
                            <Text style={styles.name} numberOfLines={1}>{user.name}</Text>
                            <Text style={styles.email} numberOfLines={1}>{user.email}</Text>
                        </View>
                    </View>

                    {/* Switch de Estado */}
                    <View style={styles.switchContainer}>
                        <Switch
                            trackColor={{ false: "#E5E7EB", true: "#A7F3D0" }}
                            thumbColor={user.isActive ? "#10B981" : "#9CA3AF"}
                            onValueChange={() => onToggleStatus(user.id, user.isActive)}
                            value={user.isActive}
                            style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                        />
                        <Text style={[styles.statusText, { color: user.isActive ? statusColor : '#9CA3AF' }]}>
                            {user.isActive ? 'Activo' : 'Inactivo'}
                        </Text>
                    </View>
                </View>

                <View style={styles.separator} />

                {/* --- DETALLES (Solo se muestran si existen) --- */}
                <View style={styles.detailsContainer}>
                    {/* Teléfono */}
                    {user.phoneNumber ? (
                        <View style={styles.detailRow}>
                            <Ionicons name="call-outline" size={16} color="#6B7280" style={styles.detailIcon} />
                            <Text style={styles.detailText}>{user.phoneNumber}</Text>
                        </View>
                    ) : null}

                    {/* Dirección */}
                    {user.address ? (
                        <View style={styles.detailRow}>
                            <Ionicons name="location-outline" size={16} color="#6B7280" style={styles.detailIcon} />
                            <Text style={styles.detailText} numberOfLines={1}>{user.address}</Text>
                        </View>
                    ) : null}

                    {/* Fecha siempre visible */}
                    <View style={styles.detailRow}>
                        <Ionicons name="calendar-outline" size={16} color="#6B7280" style={styles.detailIcon} />
                        <Text style={styles.detailText}>
                            Registrado el {new Date(user.createdAt).toLocaleDateString()}
                        </Text>
                    </View>
                </View>

                {/* --- ACCIONES (Botones Grandes) --- */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.editBtn]}
                        onPress={() => onEdit(user.id)}
                    >
                        <Ionicons name="pencil" size={18} color="#fff" />
                        <Text style={styles.btnText}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.actionBtn, styles.deleteBtn]}
                        onPress={() => onDelete(user.id)}
                    >
                        <Ionicons name="trash-bin" size={18} color="#EF4444" />
                        <Text style={[styles.btnText, { color: '#EF4444' }]}>Borrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: 16,
        marginHorizontal: 16,
        marginBottom: 16,
        overflow: 'hidden',
        // Sombras ricas
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 4,
        borderWidth: 1,
        borderColor: '#F3F4F6'
    },
    statusBar: {
        width: 6,
        height: '100%',
    },
    content: {
        flex: 1,
        padding: 16,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    identityContainer: {
        flexDirection: 'row',
        flex: 1,
        marginRight: 10,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 14, 
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    initials: {
        fontSize: 20,
        fontWeight: '800',
    },
    textInfo: {
        justifyContent: 'center',
        flex: 1,
    },
    name: {
        fontSize: 17,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 2,
    },
    email: {
        fontSize: 13,
        color: '#6B7280',
    },
    switchContainer: {
        alignItems: 'flex-end',
    },
    statusText: {
        fontSize: 10,
        fontWeight: '600',
        marginTop: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    separator: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 12,
    },
    detailsContainer: {
        marginBottom: 16,
        gap: 6,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        marginRight: 8,
        width: 20, 
    },
    detailText: {
        fontSize: 13,
        color: '#4B5563',
        flex: 1,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 10,
    },
    editBtn: {
        backgroundColor: '#3B82F6',
    },
    deleteBtn: {
        backgroundColor: '#FEF2F2', 
        borderWidth: 1,
        borderColor: '#FEE2E2',
    },
    btnText: {
        fontWeight: '600',
        fontSize: 14,
        color: 'white',
        marginLeft: 6,
    },
});