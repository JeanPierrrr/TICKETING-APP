# 📱 Ticketing Mobile App

Application mobile React Native avec Expo pour la gestion de billets.

## 🚀 Installation et Configuration

### Prérequis
- Node.js et npm installés
- Expo CLI: `npm install -g expo-cli`
- Expo Go app sur votre téléphone (Android ou iOS)

### Installation
```bash
cd mobile
npm install
```

## 📋 Configuration pour Android

**Important:** Android ne peut pas accéder à `localhost` sur votre machine développement. Vous devez utiliser l'adresse IP de votre machine.

### Option 1: Utiliser 10.0.2.2 (émulateur Android)
Le fichier `src/config/api.js` est déjà configuré pour utiliser `10.0.2.2:3001` sur Android, qui est l'alias spécial d'Android pour accéder au serveur localhost de la machine hôte.

```bash
# Assurez-vous que le backend est en cours d'exécution
npm run dev  # dans le dossier backend

# Démarrer l'app mobile
npm start
```

### Option 2: Utiliser votre adresse IP locale (téléphone physique)
1. Trouvez votre adresse IP:
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

2. Modifiez `src/config/api.js`:
```javascript
const API_BASE_URL = 'http://192.168.X.X:3001/api'; // Remplacez par votre IP
```

3. Assurez-vous que le firewall autorise le port 3001

## 🏃 Démarrage

```bash
# Démarrer le serveur Expo
npm start

# Puis:
# - Appuyez sur 'a' pour Android
# - Appuyez sur 'i' pour iOS
# - Appuyez sur 'w' pour web
```

## 📱 Screens

- **LoginScreen** - Connexion utilisateur
- **RegisterScreen** - Inscription
- **HomeScreen** - Liste des événements
- **ScannerScreen** - Scanner QR code
- **TicketsScreen** - Mes billets
- **ProfileScreen** - Mon profil

## 🔑 Identifiants de Test

```
Email: user@example.com
Mot de passe: password123
```

## 🛠️ Dépannage

### L'app ne répond pas au démarrage
1. Effacez le cache Expo: `expo start --clear`
2. Vérifiez que le backend est en cours d'exécution: `npm run dev` dans `backend/`
3. Vérifiez la connexion réseau

### Erreur "Cannot find module"
```bash
# Réinstallez les dépendances
rm -rf node_modules
npm install
```

### Erreur de connexion API
- Vérifiez que le backend est en cours d'exécution sur le port 3001
- Vérifiez la configuration dans `src/config/api.js`
- Assurez-vous que le firewall autorise le port 3001

## 📦 Dépendances principales

- React Native & Expo
- React Navigation
- React Query (Tanstack Query)
- Axios
- Expo Secure Store
- Expo Barcode Scanner
