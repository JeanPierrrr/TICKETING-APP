import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function PaymentScreen() {
  const [amount, setAmount] = useState('1000');
  const [quantity, setQuantity] = useState('1');
  const [step, setStep] = useState('choice'); // 'choice' | 'validation'
  const [method, setMethod] = useState(null); // 'wave' | 'orange' | 'twilio'
  const [phone, setPhone] = useState('');
  const [validationSent, setValidationSent] = useState(false);

  const sendValidationSMS = async () => {
    try {
      const res = await fetch('http://localhost:3001/api/payments/send-validation-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, amount, quantity, service: method })
      });
      if (!res.ok) throw new Error('Erreur lors de l\'envoi du SMS');
      setValidationSent(true);
      Alert.alert('Succès', 'Message de validation envoyé !');
    } catch (e) {
      setValidationSent(false);
      Alert.alert('Erreur', "Erreur lors de l'envoi du message.");
    }
  };

  if (step === 'choice') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Choisissez votre moyen de paiement</Text>
        <Text style={styles.label}>Montant à payer :</Text>
        <TextInput style={styles.input} value={amount} onChangeText={setAmount} keyboardType="numeric" />
        <Text style={styles.label}>Quantité :</Text>
        <TextInput style={styles.input} value={quantity} onChangeText={setQuantity} keyboardType="numeric" />
        <TouchableOpacity style={[styles.button, { backgroundColor: '#10b981' }]} onPress={() => { setMethod('wave'); setStep('validation'); }}>
          <Text style={styles.buttonText}>Payer avec Wave</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#f59e42' }]} onPress={() => { setMethod('orange'); setStep('validation'); }}>
          <Text style={styles.buttonText}>Payer avec Orange Money</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#2563eb' }]} onPress={() => { setMethod('twilio'); setStep('validation'); }}>
          <Text style={styles.buttonText}>Payer par Carte bancaire</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (step === 'validation') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Validation du paiement</Text>
        <Text style={styles.label}>Montant : {parseInt(amount).toLocaleString()} XOF</Text>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#e5e7eb' }]} onPress={() => Alert.alert('QR Code', 'Affichage du QR Code (à implémenter)') }>
          <Text style={[styles.buttonText, { color: '#222' }]}>Valider par QR Code</Text>
        </TouchableOpacity>
        <Text style={{ marginVertical: 10, color: '#888', fontWeight: 'bold' }}>ou</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Numéro de téléphone" keyboardType="phone-pad" />
        <TouchableOpacity style={[styles.button, { backgroundColor: '#2563eb' }]} onPress={sendValidationSMS} disabled={!phone}>
          <Text style={styles.buttonText}>Envoyer le message de validation</Text>
        </TouchableOpacity>
        {validationSent && <Text style={{ color: 'green', marginTop: 10 }}>Message envoyé !</Text>}
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#f3f4f6' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 24 },
  label: { fontSize: 16, marginTop: 12 },
  input: { width: '100%', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginTop: 8, backgroundColor: '#fff' },
  button: { width: '100%', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
