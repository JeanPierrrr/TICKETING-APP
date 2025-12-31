import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import config from '../config/api';

const API_URL = config.API_URL;

const api = axios.create({
    baseURL: API_URL,
    timeout: config.API_TIMEOUT,
});

// Intercepteur pour ajouter le token
api.interceptors.request.use(async (config) => {
    try {
        const token = await SecureStore.getItemAsync('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    } catch (err) {
        console.error('Error retrieving token:', err);
    }
    return config;
});

export const authAPI = {
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password });
        if (response.data.token) {
            await SecureStore.setItemAsync('authToken', response.data.token);
        }
        return response.data;
    },

    register: async (email, password, first_name, last_name) => {
        const response = await api.post('/auth/register', {
            email,
            password,
            first_name,
            last_name,
        });
        if (response.data.token) {
            await SecureStore.setItemAsync('authToken', response.data.token);
        }
        return response.data;
    },

    logout: async () => {
        await SecureStore.deleteItemAsync('authToken');
    },

    getProfile: async () => {
        const response = await api.get('/auth/profile');
        return response.data.user;
    },
};

export const eventsAPI = {
    getEvents: async () => {
        const response = await api.get('/events');
        return response.data.events || [];
    },

    getEvent: async (id) => {
        const response = await api.get(`/events/${id}`);
        return response.data.event;
    },
};

export const ticketsAPI = {
    getTickets: async (eventId) => {
        const response = await api.get(`/tickets/events/${eventId}/tickets`);
        return response.data.tickets || [];
    },

    getBookings: async () => {
        const response = await api.get('/tickets/bookings');
        return response.data.bookings || [];
    },

    createBooking: async (eventId, ticketId, quantity) => {
        const response = await api.post('/tickets/bookings', {
            eventId,
            ticketId,
            quantity,
        });
        return response.data;
    },
};

export default api;
