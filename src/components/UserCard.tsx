import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { User } from '../types/user.type';
import { colors, spacing, shadows, borderRadius, typography } from '../theme/colors';

interface UserCardProps {
    user: User;
    onDelete: (id: string) => void;
    onEdit: (id: string) => void;
    onToggleStatus: (id: string, currentStatus: boolean) => void;
    onPressCard: (id: string) => void;
}

export const UserCard = ({ user, onDelete, onEdit, onToggleStatus, onPressCard }: UserCardProps) => {
    const statusColor = user.isActive ? colors.success : colors.error;
    const bgStatusColor = user.isActive ? colors.successLight : colors.errorLight;

    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.9}
            onPress={() => onPressCard(user.id)}
        >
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
                            trackColor={{ false: colors.switchOff, true: colors.successBg }}
                            thumbColor={user.isActive ? colors.success : colors.switchOffThumb}
                            onValueChange={() => onToggleStatus(user.id, user.isActive)}
                            value={user.isActive}
                            style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                        />
                        <Text style={[styles.statusText, { color: user.isActive ? statusColor : colors.textDisabled }]}>
                            {user.isActive ? 'Activo' : 'Inactivo'}
                        </Text>
                    </View>
                </View>

                <View style={styles.separator} />

                {/* --- DETALLES --- */}
                <View style={styles.detailsContainer}>
                    {user.phoneNumber && (
                        <View style={styles.detailRow}>
                            <Ionicons name="call-outline" size={16} color={colors.textMuted} style={styles.detailIcon} />
                            <Text style={styles.detailText}>{user.phoneNumber}</Text>
                        </View>
                    )}

                    {user.address && (
                        <View style={styles.detailRow}>
                            <Ionicons name="location-outline" size={16} color={colors.textMuted} style={styles.detailIcon} />
                            <Text style={styles.detailText} numberOfLines={1}>{user.address}</Text>
                        </View>
                    )}

                    <View style={styles.detailRow}>
                        <Ionicons name="calendar-outline" size={16} color={colors.textMuted} style={styles.detailIcon} />
                        <Text style={styles.detailText}>
                            Registrado el {new Date(user.createdAt).toLocaleDateString()}
                        </Text>
                    </View>
                </View>

                {/* --- ACCIONES --- */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.editBtn]}
                        onPress={() => onEdit(user.id)}
                    >
                        <Ionicons name="pencil" size={18} color={colors.surface} />
                        <Text style={styles.btnText}>Editar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.actionBtn, styles.deleteBtn]}
                        onPress={() => onDelete(user.id)}
                    >
                        <Ionicons name="trash-bin" size={18} color={colors.error} />
                        <Text style={[styles.btnText, { color: colors.error }]}>Borrar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.xl,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.lg,
        overflow: 'hidden',
        ...shadows.card,
        borderWidth: 1,
        borderColor: colors.borderLight
    },
    statusBar: {
        width: 6,
        height: '100%',
    },
    content: {
        flex: 1,
        padding: spacing.lg,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    identityContainer: {
        flexDirection: 'row',
        flex: 1,
        marginRight: spacing.sm,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: spacing.md,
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
        ...typography.heading,
        color: colors.textPrimary,
        marginBottom: 2,
    },
    email: {
        ...typography.caption,
        color: colors.textMuted,
    },
    switchContainer: {
        alignItems: 'flex-end',
    },
    statusText: {
        ...typography.small,
        marginTop: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    separator: {
        height: 1,
        backgroundColor: colors.borderLight,
        marginVertical: spacing.md,
    },
    detailsContainer: {
        marginBottom: spacing.lg,
        gap: 6,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailIcon: {
        marginRight: spacing.sm,
        width: 20,
    },
    detailText: {
        ...typography.caption,
        color: colors.textTertiary,
        flex: 1,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: spacing.sm + 2,
        borderRadius: borderRadius.sm,
    },
    editBtn: {
        backgroundColor: colors.primaryLight,
    },
    deleteBtn: {
        backgroundColor: colors.errorBg,
        borderWidth: 1,
        borderColor: colors.errorLight,
    },
    btnText: {
        ...typography.bodyBold,
        fontSize: 14,
        color: colors.surface,
        marginLeft: 6,
    },
});