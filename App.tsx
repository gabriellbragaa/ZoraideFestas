import React from 'react';
import './firebaseConfig'; // garante a inicialização do Firebase no startup
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from './src/theme';
import { Home, Produtos, Aluguel, Contato, TabParamList } from './src/screens';

const Tab = createBottomTabNavigator<TabParamList>();
const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
  Início: 'home',
  Produtos: 'gift',
  Aluguel: 'key',
  Contato: 'chatbubbles',
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer
        theme={{
          ...DefaultTheme,
          colors: {
            ...DefaultTheme.colors,
            primary: colors.primary,
            background: colors.bg,
          },
        }}
      >
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerStyle: { backgroundColor: colors.primary },
            headerShadowVisible: false,
            headerTintColor: colors.onPrimary,
            headerTitleStyle: { fontWeight: '800' },
            title: route.name === 'Início' ? 'Zoraide Festas' : route.name,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
            tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
            tabBarIcon: ({ color, size }) => (
              <Ionicons name={icons[route.name]} size={size} color={color} />
            ),
          })}
        >
          <Tab.Screen name="Início" component={Home} />
          <Tab.Screen name="Produtos" component={Produtos} />
          <Tab.Screen name="Aluguel" component={Aluguel} />
          <Tab.Screen name="Contato" component={Contato} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
