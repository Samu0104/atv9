// src/screens/SignUpScreen.js
import React, { useState } from 'react';
import { View, TextInput, Button, Text, Alert } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function CadastroScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleSignUp = async () => {
        if (!email || !password) return Alert.alert('Erro', 'Preencha email e senha');
        if (password.length < 6) return Alert.alert('Erro', 'Senha precisa ter pelo menos 6 caracteres');
        try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        Alert.alert('Sucesso', `Conta criada: ${userCredential.user.email}`);
        // após criar, o onAuthStateChanged no App.js logará o usuário automaticamente
        } catch (error) {
        Alert.alert('Erro', error.message);
        }
        };

return (
<View style={{ padding: 16 }}>
<Text>Email</Text>
<TextInput value={email} onChangeText={setEmail} keyboardType="email-address"
autoCapitalize="none" style={{ borderWidth:1, marginBottom:12, padding:8 }} />
<Text>Senha</Text>
<TextInput value={password} onChangeText={setPassword} secureTextEntry style={{
borderWidth:1, marginBottom:12, padding:8 }} />
<Button title="Cadastrar" onPress={handleSignUp} />
<Text style={{ marginTop: 16 }}>Já tem conta? <Text style={{color:'blue'}} onPress={() =>
navigation.navigate('Login')}>Entrar</Text></Text>
</View>
);
}