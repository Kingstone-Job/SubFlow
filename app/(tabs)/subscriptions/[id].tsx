// app/(tabs)/subscriptions/[id].tsx
import { Text, View } from 'react-native';
import { Link, useLocalSearchParams } from 'expo-router';

export default function SubscriptionDetail() {

    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-3xl font-bold text-brand-primary">Subscription Detail Screen</Text>
            <Text className="text-3xl font-bold text-brand-primary">{id}</Text>


            <Link href="/Subscriptions" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Back to Subscriptions</Link>
        </View>
    );
} 