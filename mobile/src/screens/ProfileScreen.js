import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useQuery, useMutation } from '@tanstack/react-query';
import { authAPI } from '../services/api';

export default function ProfileScreen({ navigation }) {
    const {
        data: user,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['profile'],
        queryFn: authAPI.getProfile,
    });

    const logoutMutation = useMutation({
        mutationFn: authAPI.logout,
        onSuccess: () => {
            navigation.replace('Login');
        },
    });

    const handleLogout = () => {
        logoutMutation.mutate();
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );
    }

    if (error || !user) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>Erreur de chargement du profil</Text>
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                >
                    <Text style={styles.logoutButtonText}>Se déconnecter</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.profileCard}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarText}>
                        {user.first_name?.charAt(0)}{user.last_name?.charAt(0)}
                    </Text>
                </View>

                <Text style={styles.profileName}>
                    {user.first_name} {user.last_name}
                </Text>

                <View style={styles.profileInfo}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>{user.email}</Text>
                </View>

                <View style={styles.profileInfo}>
                    <Text style={styles.infoLabel}>Rôle</Text>
                    <Text style={styles.infoValue}>
                        {user.role === 'admin'
                            ? 'Administrateur'
                            : user.role === 'organizer'
                                ? 'Organisateur'
                                : 'Utilisateur'}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                    disabled={logoutMutation.isPending}
                >
                    <Text style={styles.logoutButtonText}>
                        {logoutMutation.isPending ? 'Déconnexion...' : 'Se déconnecter'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
        paddingHorizontal: 16,
        paddingTop: 32,
    },
    profileCard: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#2563eb',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
    },
    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1f2937',
        marginBottom: 24,
    },
    profileInfo: {
        width: '100%',
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb',
        paddingBottom: 12,
    },
    infoLabel: {
        fontSize: 12,
        color: '#6b7280',
        fontWeight: '600',
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        color: '#1f2937',
        fontWeight: '500',
    },
    logoutButton: {
        width: '100%',
        backgroundColor: '#ef4444',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 24,
    },
    logoutButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    errorText: {
        fontSize: 16,
        color: '#dc2626',
        textAlign: 'center',
        marginBottom: 16,
    },
});
