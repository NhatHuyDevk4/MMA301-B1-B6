import { useColorScheme } from '@/hooks/use-color-scheme'; // hook để lấy màu sắc của app
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar'; // Hiển thị thanh trạng thái của app: pin giờ sóng
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated'; // animation cho react native
export const unstable_settings = {
  anchor: 'product',
};

export default function RootLayout() {

  const [checking, setChecking] = useState(true);
  const [hasToken, setHasToken] = useState(false);
  const colorScheme = useColorScheme();

  const checkToken = async () => {
    try {
      const token = await AsyncStorage.getItem('access_token');
      console.log('Token:', token);
      setHasToken(!!token); // Chuyển đổi token thành boolean ==> !!token hiện là kiểu true/false
    } catch (error) {
      setHasToken(false);
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    checkToken();
  }, []);

  if (checking) {
    return (
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      </ThemeProvider>
    )
  }

  // có token thì render app
  return (
    <GestureHandlerRootView>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          {!hasToken ? (
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          ) : (
            <>
              <Stack.Screen name="product" options={{ headerShown: false }} />
              <Stack.Screen name="(profile)" options={{ headerShown: false }} />
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
              <Stack.Screen name="ailearn" options={{ presentation: 'modal', title: 'Modal' }} />
            </>
          )}
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}


// Stack Navigator của expo router
// Stack là một navigator có thể chứa nhiều screen và chuyển đổi giữa chúng