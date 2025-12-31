import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export default function QRCodeScreen({ route }) {
  const { amount, quantity } = route.params || {};
  const qrValue = JSON.stringify({ amount, quantity, type: 'paiement' });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scannez ce QR Code pour valider le paiement</Text>
      <View style={styles.qrContainer}>
        <QRCode value={qrValue} size={220} />
      </View>
      <Text style={styles.info}>Montant : {parseInt(amount).toLocaleString()} XOF</Text>
      <Text style={styles.info}>Quantité : {quantity}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6', padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 24, textAlign: 'center' },
  qrContainer: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 24 },
  info: { fontSize: 16, marginTop: 8 },
});
