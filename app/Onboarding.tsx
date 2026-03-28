// app/Onboarding.tsx
import { Text, View } from 'react-native';
import { Link } from "expo-router";

export default function Onboarding() {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-3xl font-bold text-brand-primary">Onboarding Screen</Text>
            <Link href="/" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Home</Link>
        </View>
    );
}