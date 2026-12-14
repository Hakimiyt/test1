import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import MenuScreen from './screens/MenuScreen';
import DetailScreen from './screens/DetailScreen';
import OrderSummaryScreen from './screens/OrderSummaryScreen';
import ProfileScreen from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack = skrin yang bertindan (Menu -> Detail -> Ringkasan)
function MenuStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FF8C00' }, // header oren
        headerTintColor: '#FFF', // teks & butang undur putih
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="Menu" component={MenuScreen} options={{ title: 'Bento Express Menu' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Maklumat Pesanan' }} />
      <Stack.Screen name="OrderSummary" component={OrderSummaryScreen} options={{ title: 'Ringkasan Pesanan' }} />
    </Stack.Navigator>
  );
}

// Tab = menu di bahagian bawah skrin
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#FF8C00', // tab aktif oren
            tabBarInactiveTintColor: '#888',
            tabBarHideOnKeyboard: true,
          }}
        >
          <Tab.Screen
            name="Utama"
            component={MenuStack}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="restaurant" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Profil"
            component={ProfileScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="person" size={size} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}