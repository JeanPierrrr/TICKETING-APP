export const getErrorMessage = (error) => {
    if (error.response?.data?.message) {
        return error.response.data.message;
    }
    if (error.message === 'Network Error') {
        return 'Erreur de connexion réseau. Vérifiez que le serveur est accessible.';
    }
    if (error.code === 'ECONNREFUSED') {
        return 'Impossible de se connecter au serveur. Vérifiez que le backend est en cours d\'exécution.';
    }
    if (error.message === 'timeout of 10000ms exceeded') {
        return 'Délai d\'attente dépassé. Vérifiez votre connexion réseau.';
    }
    return error.message || 'Une erreur est survenue';
};

export const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

export const formatPrice = (price) => {
    return `€${parseFloat(price).toFixed(2)}`;
};
