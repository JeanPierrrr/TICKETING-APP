# 🎫 Ticketing App - Full Stack

Une application complète de gestion de billetterie avec Next.js, Express, MySQL, et Stripe.

## 🚀 Démarrage rapide

### Prérequis
- Node.js 16+
- MySQL 5.7+ (ou MariaDB)
- npm ou yarn

### Installation

1. **Clonez le repository**
```bash
git clone <repo-url>
cd TICKETING-APP
```

2. **Installation du backend**
```bash
cd backend
npm install
```

3. **Installation du frontend**
```bash
cd ../frontend-web
npm install
```

### Configuration

#### Backend (.env)
Créez un fichier `.env` dans le dossier `backend`:
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=ticketing_app

# JWT
JWT_SECRET=votre-clé-secrète-très-longue-ici

# Stripe
STRIPE_PUBLIC_KEY=pk_test_votre_clé
STRIPE_SECRET_KEY=sk_test_votre_clé
STRIPE_WEBHOOK_SECRET=whsec_votre_secret
```

#### Frontend (.env.local)
Créez un fichier `.env.local` dans le dossier `frontend-web`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Base de données

1. Créez la base de données:
```sql
CREATE DATABASE ticketing_app;
```

2. Importez le schema:
```bash
mysql -u root -p ticketing_app < backend/database/schema.sql
```

### Lancer l'application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend-web
npm run dev
```

Accédez à http://localhost:3000

## 📁 Structure du projet

```
TICKETING-APP/
├── backend/
│   ├── src/
│   │   ├── config/         # Configuration (DB, auth)
│   │   ├── controllers/    # Logique métier
│   │   ├── middleware/     # Middleware Express
│   │   ├── routes/         # Routes API
│   │   └── index.js        # Entrée de l'app
│   ├── database/
│   │   └── schema.sql      # Schéma MySQL
│   ├── .env                # Variables d'environnement
│   └── package.json
│
├── frontend-web/
│   ├── src/
│   │   ├── app/            # Pages Next.js
│   │   ├── components/     # Composants React
│   │   ├── lib/            # Utilitaires
│   │   └── styles/
│   ├── public/
│   ├── .env.local          # Variables d'environnement
│   └── package.json
│
└── README.md
```

## 🔑 Endpoints API

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/refresh` - Renouveler le token

### Événements
- `GET /api/events` - Liste des événements
- `GET /api/events/:id` - Détail d'un événement
- `POST /api/events` (admin) - Créer un événement

### Tickets
- `GET /api/tickets/events/:eventId/tickets` - Tickets d'un événement
- `POST /api/tickets/bookings` - Créer une réservation
- `GET /api/tickets/bookings` - Mes réservations
- `DELETE /api/tickets/bookings/:bookingId` - Annuler une réservation

### Paiements
- `POST /api/payments/payment-intent` - Créer une intention de paiement
- `POST /api/payments/confirm-payment` - Confirmer le paiement
- `POST /api/payments/webhook` - Webhook Stripe

## 🔐 Authentification

L'API utilise JWT (JSON Web Tokens). Pour accéder aux endpoints protégés:

```javascript
// Dans le header Authorization
Authorization: Bearer <token>
```

## 💳 Paiements Stripe

Les paiements sont traités via Stripe:

1. Le frontend crée une intention de paiement
2. L'utilisateur complète le paiement
3. Webhook confirme et met à jour la réservation

## 🧪 Données de test

Des utilisateurs et événements de test sont créés lors de l'import du schema:

**Utilisateurs:**
- admin@ticketing.app / password
- organizer@ticketing.app / password
- user@ticketing.app / password

**Événements:**
- Concert Jazz Live (€45)
- Festival Électronique (€99)
- Conférence Tech 2025 (€199)

## 🛠️ Technologie

**Backend:**
- Express.js - Framework web
- MySQL2 - Client MySQL
- JWT - Authentification
- Bcrypt - Hash de mots de passe
- Stripe - Paiements
- CORS - Cross-origin requests

**Frontend:**
- Next.js 14 - Framework React
- Tailwind CSS - Styling
- Axios - Client HTTP
- TypeScript - Typage statique

## 📝 TODO / Fonctionnalités futures

- [ ] Page de détail d'un événement
- [ ] Panier d'achat
- [ ] Système de notifications
- [ ] Profil utilisateur
- [ ] Historique des achats
- [ ] Téléchargement des tickets (QR codes)
- [ ] Système de filtrage avancé
- [ ] Recherche full-text
- [ ] App mobile (React Native)
- [ ] Analytics dashboard (admin)

## 🐛 Troubleshooting

### La base de données ne se connecte pas
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les credentials dans `.env`
- Vérifiez que la base de données `ticketing_app` existe

### Le frontend ne peut pas joindre le backend
- Vérifiez que le backend écoute sur le port 3001
- Vérifiez la variable `NEXT_PUBLIC_API_URL` dans `.env.local`
- Vérifiez les paramètres CORS dans le backend

### Erreur Stripe
- Vérifiez vos clés API Stripe
- Assurez-vous d'avoir un compte Stripe actif
- Vérifiez le webhook secret

## 📄 License

MIT

## 👥 Support

Pour toute question, veuillez ouvrir une issue dans le repository.
