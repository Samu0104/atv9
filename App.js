// App.js
import 'react-native-gesture-handler'; // importante como side-effect (ou use GestureHandlerRootView)
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebase'; // verifique se exporta `auth`
import LoginScreen from './src/screens/Login';
import CadastroScreen from './src/screens/Cadastro';
import HomeScreen from './src/screens/homescreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      if (initializing) setInitializing(false);
    });

    // cleanup
    return unsubscribe;
  }, [initializing]); // opcional: manter initializing aqui é seguro

  if (initializing) {
    // mostra loader em vez de tela em branco
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator>
          {user ? (
            // usuário logado → Home
            <Stack.Screen name="Home" options={{ title: 'Bem-vindo' }}>
              {(props) => <HomeScreen {...props} user={user} />}
            </Stack.Screen>
          ) : (
            // não logado → Login / Cadastro
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen
                name="SignUp"
                component={CadastroScreen}
                options={{ title: 'Cadastrar' }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
