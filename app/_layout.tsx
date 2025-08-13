1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { CalculatorProvider } from "@/contexts/CalculatorContext";

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ 
      headerBackTitle: "رجوع",
      headerTitleAlign: "center",
      headerStyle: {
        backgroundColor: "#1e40af",
      },
      headerTintColor: "#ffffff",
      headerTitleStyle: {
        fontWeight: "bold",
        fontSize: 18,
      }
    }}>
      <Stack.Screen name="index" options={{ 
        title: "hakoolab",
        headerShown: true 
      }} />
      <Stack.Screen name="calculators/tds-converter" options={{ 
        title: "محول TDS والناقلية" 
      }} />
      <Stack.Screen name="calculators/hardness-converter" options={{ 
        title: "محول عسر الماء" 
      }} />
      <Stack.Screen name="calculators/lsi-calculator" options={{ 
        title: "مؤشر لانجليير للتشبع" 
      }} />
      <Stack.Screen name="info-modal" options={{ 
        presentation: "modal",
        title: "معلومات الصيغة"
      }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <CalculatorProvider>
          <RootLayoutNav />
        </CalculatorProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}