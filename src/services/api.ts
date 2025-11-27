import Constants from 'expo-constants';

// Leer variables de entorno
const BACKEND_IP = Constants.expoConfig?.extra?.EXPO_PUBLIC_BACKEND_IP ||
    process.env.EXPO_PUBLIC_BACKEND_IP ||
    'localhost';

const BACKEND_PORT = Constants.expoConfig?.extra?.EXPO_PUBLIC_BACKEND_PORT ||
    process.env.EXPO_PUBLIC_BACKEND_PORT ||
    '3000';

// Construir URL base
export const API_BASE_URL = `http://${BACKEND_IP}:${BACKEND_PORT}`;
export const API_URL = `${API_BASE_URL}/users`;

// Para debugging (eliminar en producción)
if (__DEV__) {
    console.log('🌐 API Configuration:');
    console.log(`   Backend IP: ${BACKEND_IP}`);
    console.log(`   Backend Port: ${BACKEND_PORT}`);
    console.log(`   API URL: ${API_URL}`);
}