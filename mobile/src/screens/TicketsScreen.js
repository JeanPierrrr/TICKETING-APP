import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { ticketsAPI } from '../services/api';
import { formatPrice, getErrorMessage } from '../utils/helpers';

export default function TicketsScreen() {
    const {
        data: bookings = [],
        isLoading,
        error,
        refetch,
    } = useQuery({
        queryKey: ['bookings'],
        queryFn: ticketsAPI.getBookings,
    });

    const [refreshing, setRefreshing] = useState(false);

    const handleRefresh = async () => {
        setRefreshing(true);
        await refetch();
        setRefreshing(false);
    };

    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#2563eb" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.container}>
                <Text style={styles.errorText}>{getErrorMessage(error)}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🎫 Mes Billets</Text>
            {bookings.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>Aucun billet pour le moment</Text>
                </View>
            ) : (
                <FlatList
                    data={bookings}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.ticketCard}>
                            <View style={styles.ticketHeader}>
                                <Text style={styles.ticketEvent}>{item.event_title}</Text>
                                <Text
                                    style={[
                                        styles.ticketStatus,
                                        {
                                            color:
                                                item.status === 'confirmed'
                                                    ? '#059669'
                                                    : item.status === 'pending'
                                                    ? '#d97706'
                                                    : '#dc2626',
                                        },
                                    ]}
                                >
                                    {item.status === 'confirmed'
                                        ? 'Confirmé'
                                        : item.status === 'pending'
                                        ? 'En attente'
                                        : 'Annulé'}
                                </Text>
                            </View>
                            <Text style={styles.ticketInfo}>
                                Quantité: {item.quantity} | Prix: {formatPrice(item.total_price)}
                            </Text>
                        </View>
                    )}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
                    }
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#1f2937',
    },
    ticketCard: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#2563eb',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    ticketHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    ticketEvent: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1f2937',
        flex: 1,
    },
    ticketStatus: {
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    ticketInfo: {
        fontSize: 14,
        color: '#6b7280',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#6b7280',
        textAlign: 'center',
    },
    listContent: {
        paddingBottom: 16,
    },
    errorText: {
        fontSize: 16,
        color: '#dc2626',
        textAlign: 'center',
        marginTop: 20,
    },
});
