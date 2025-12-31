import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { eventsAPI } from '../services/api';
import { formatPrice, getErrorMessage } from '../utils/helpers';

export default function HomeScreen({ navigation }) {
    const { data: events = [], isLoading, error } = useQuery({
        queryKey: ['events'],
        queryFn: eventsAPI.getEvents,
        retry: 2,
    });

    const handleEventPress = (event) => {
        navigation.navigate('EventDetail', { event });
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
            <Text style={styles.title}>🎫 Événements</Text>
            <FlatList
                data={events}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.eventCard}
                        onPress={() => handleEventPress(item)}
                    >
                        <Text style={styles.eventTitle}>{item.title}</Text>
                        <Text style={styles.eventLocation}>📍 {item.location}</Text>
                        <Text style={styles.eventPrice}>{formatPrice(item.price)}</Text>
                        <Text style={styles.eventDescription}>{item.description}</Text>
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.listContent}
            />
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
    eventCard: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    eventTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 8,
    },
    eventLocation: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 4,
    },
    eventPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2563eb',
        marginBottom: 8,
    },
    eventDescription: {
        fontSize: 13,
        color: '#6b7280',
        numberOfLines: 2,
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
