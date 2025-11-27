import { Stack } from "expo-router";
import { colors } from "../src/theme/colors";

export default function RootLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: colors.primary },
                headerTintColor: colors.surface,
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Screen name="index" options={{ title: 'Lista Usuarios' }} />
            <Stack.Screen name="user-form" options={{ title: 'Formulario' }} />
            <Stack.Screen name="user/[id]" options={{ title: 'Detalle' }} />
        </Stack>
    );
}