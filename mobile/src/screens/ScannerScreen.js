import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';

export default function ScannerScreen() {
    const [hasPermission, setHasPermission] = useState(null);
    const [scanned, setScanned] = useState(false);
    const [isScanning, setIsScanning] = useState(true);

    useEffect(() => {
        const getBarCodeScannerPermissions = async () => {
            const { status } = await BarCodeScanner.requestPermissionsAsync();
            setHasPermission(status === 'granted');
        };

        getBarCodeScannerPermissions();
    }, []);

    const handleBarCodeScanned = ({ type, data }) => {
        setScanned(true);
        Alert.alert(
            'Code QR Scanné',
            `Type: ${type}\nDonnées: ${data}`,
            [
                {
                    text: 'Rescanner',
                    onPress: () => setScanned(false),
                },
            ]
        );
        // Ici, tu peux envoyer data à l'API backend pour valider le paiement
    };

    if (hasPermission === null) {
        return (
            <View style={styles.container}>
                <Text>Demande de permission caméra...</Text>
            </View>
        );
    }

    if (hasPermission === false) {
        return (
            <View style={styles.container}>
                <Text style={styles.permissionText}>
                    La permission d'accès à la caméra est requise pour scanner les codes QR
                </Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {isScanning ? (
                <BarCodeScanner
                    onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
                    style={StyleSheet.absoluteFillObject}
                />
            ) : null}

            <View style={styles.overlay}>
                <View style={styles.overlayTop} />
                <View style={styles.overlayMiddle}>
                    <View style={styles.overlaySide} />
                    <View style={styles.scanArea} />
                    <View style={styles.overlaySide} />
                </View>
                <View style={styles.overlayBottom} />
            </View>

            <View style={styles.instructionContainer}>
                <Text style={styles.instructionText}>
                    Positionnez le code QR dans le cadre
                </Text>
            </View>

            <TouchableOpacity
                style={styles.toggleButton}
                onPress={() => setIsScanning(!isScanning)}
            >
                <Text style={styles.toggleButtonText}>
                    {isScanning ? 'Arrêter' : 'Scanner'}
                </Text>
            </TouchableOpacity>

            {scanned && (
                <Text style={{ marginTop: 20 }}>
                    Scanné ! Relance l'appareil pour un autre scan.
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    overlayTop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    overlayMiddle: {
        flexDirection: 'row',
        flex: 1,
    },
    overlaySide: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    scanArea: {
        width: 250,
        height: 250,
        borderColor: '#2563eb',
        borderWidth: 2,
        backgroundColor: 'transparent',
    },
    overlayBottom: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    instructionContainer: {
        position: 'absolute',
        bottom: 100,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    instructionText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    toggleButton: {
        position: 'absolute',
        bottom: 30,
        left: '25%',
        right: '25%',
        backgroundColor: '#2563eb',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    toggleButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
    permissionText: {
        fontSize: 16,
        color: 'white',
        textAlign: 'center',
        paddingHorizontal: 24,
    },
});
