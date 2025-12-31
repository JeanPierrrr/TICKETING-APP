import { Platform } from 'react-native';

// Pour développement local:
// Android: utilisez l'IP de votre machine (ex: 192.168.x.x) à la place de localhost
// iOS: peut utiliser localhost:3001
// Pour production: utilisez votre URL serveur

const API_BASE_URL = Platform.select({
    android: 'http://10.0.2.2:3001/api', // 10.0.2.2 est l'alias Android pour localhost
    ios: 'http://localhost:3001/api',
    default: 'http://localhost:3001/api',
});

export default {
    API_URL: API_BASE_URL,
    API_TIMEOUT: 10000,
};
