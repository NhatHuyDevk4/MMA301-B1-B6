import { loginServices } from "@/services/auth";
import loginStylesScreen from "@/styles/auth/login";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const onLogin = async () => {
        try {
            const res = await loginServices({ email, password });

            setLoading(true);
            console.log(res.data.data.token);
            await AsyncStorage.setItem("access_token", res.data.data.token);
            router.replace("/product");
        } catch (error) {
            setLoading(false);
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={loginStylesScreen.root}>
            <Text style={loginStylesScreen.title}>
                Login Screen
            </Text>
            <Text style={loginStylesScreen.sub}>
                Chào mừng bạn quay lại!
            </Text>

            <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                autoCapitalize="none" // không tự động viết hoa chữ cái đầu
                keyboardType="email-address"
                placeholderTextColor="#94A3B8"
                style={loginStylesScreen.input}
            />
            <TextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry // ẩn mật khẩu
                placeholder="Mật khẩu"
                autoCapitalize="none" // không tự động viết hoa chữ cái đầu
                placeholderTextColor="#94A3B8"
                style={loginStylesScreen.input}
            />

            <Pressable
                onPress={onLogin}
                disabled={loading}
                style={({ pressed }) => [
                    loginStylesScreen.btn,
                    pressed && !loading ? { transform: [{ scale: 0.96 }] } : null,
                    loading ? { opacity: 0.7 } : null,
                ]}
            >
                {loading ? (
                    <ActivityIndicator size="small" color="#ffffff" />
                ) : (
                    <Text style={loginStylesScreen.btnText}>
                        Đăng nhập
                    </Text>
                )}
            </Pressable>

        </View >
    )
}

