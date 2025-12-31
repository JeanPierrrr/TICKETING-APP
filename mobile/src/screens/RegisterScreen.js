import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { authAPI } from '../services/api';

export default function RegisterScreen({ navigation }) {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const registerMutation = useMutation({
        mutationFn: (credentials) =>
            authAPI.register(credentials.email, credentials.password, credentials.first_name, credentials.last_name),
        onSuccess: () => {
            setFirstName('');
            setLastName('');
            setEmail('');
            setPassword('');
            setError('');
            navigation.replace('Home');
        },
        onError: (err) => {
            setError(err.response?.data?.message || 'Erreur d\'inscription');
        },
    });

    const handleRegister = () => {
        if (!email || !password || !firstName || !lastName) {
            setError('Tous les champs sont requis');
            return;
        }
        registerMutation.mutate({ email, password, first_name: firstName, last_name: lastName });
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>🎫 Ticketing</Text>
                <Text style={styles.subtitle}>S'inscrire</Text>

                {error && <Text style={styles.errorText}>{error}</Text>}

                <View style={styles.form}>
                    <Text style={styles.label}>Prénom</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Votre prénom"
                        value={firstName}
                        onChangeText={setFirstName}
                        editable={!registerMutation.isPending}
                    />

                    <Text style={styles.label}>Nom</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Votre nom"
                        value={lastName}
                        onChangeText={setLastName}
                        editable={!registerMutation.isPending}
                    />

                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="votre.email@exemple.com"
                        value={email}
                        onChangeText={setEmail}
                        editable={!registerMutation.isPending}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    <Text style={styles.label}>Mot de passe</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Votre mot de passe"
                        value={password}
                        onChangeText={setPassword}
                        editable={!registerMutation.isPending}
                        secureTextEntry
                    />

                    <TouchableOpacity
                        style={[
                            styles.button,
                            registerMutation.isPending && styles.buttonDisabled,
                        ]}
                        onPress={handleRegister}
                        disabled={registerMutation.isPending}
                    >
                        {registerMutation.isPending ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text style={styles.buttonText}>S'inscrire</Text>
                        )}
                    </TouchableOpacity>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.footerText}>Déjà un compte? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                        <Text style={styles.linkText}>Se connecter</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3f4f6',
    },
    content: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingVertical: 32,
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 24,
        fontWeight: '600',
        textAlign: 'center',
        color: '#1f2937',
        marginBottom: 32,
    },
    errorText: {
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
        fontSize: 14,
    },
    form: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: 8,
    },
    input: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#2563eb',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 16,
    },
    buttonDisabled: {
        backgroundColor: '#9ca3af',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
        color: '#6b7280',
    },
    linkText: {
        fontSize: 14,
        color: '#2563eb',
        fontWeight: '600',
    },
});
