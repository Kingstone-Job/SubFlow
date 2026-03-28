// app/(tabs)/Insights.tsx
import { Link } from 'expo-router';
import { Text, View } from 'react-native';

export default function Insights() {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-3xl font-bold text-brand-primary">Subscriptions Screen</Text>

            <Link href="/subscriptions/1" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Subscription Detail 1</Link>
            <Link href="/subscriptions/2" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Subscription Detail 2</Link>
            <Link href="/subscriptions/3" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Subscription Detail 3</Link>
        </View>
    );
}