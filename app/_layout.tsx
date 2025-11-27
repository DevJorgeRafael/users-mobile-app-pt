import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: '#f4511e' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            {/* Definimos las pantallas y sus títulos */}
            <Stack.Screen name="index" options={{ title: 'Usuarios Kafka' }} />
            <Stack.Screen name="create" options={{ title: 'Nuevo Usuario' }} />
        </Stack>
    );
}