import { Text, View } from 'react-native';
import { Link } from "expo-router";
import 'global.css';

export default function Page() {
    return (
        <View className="flex-1 items-center justify-center bg-white">
            <Text className="text-4xl font-bold text-brand-primary">Hello World!</Text>
            <Link href="/Onboarding" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Onboarding</Link>

            <Link href="/(auth)/SignIn" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Sign In</Link>
            <Link href="/(auth)/SignUp" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Sign Up</Link>

            <Link href="/(tabs)/Subscriptions" className="text-lg font-bold rounded-full m-3 p-3 bg-brand-secondary text-primary-foreground">Go to Subscriptions</Link>
        </View>
    );
}