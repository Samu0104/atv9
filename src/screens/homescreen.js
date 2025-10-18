import React from 'react';
import { View, Text, Button } from 'react-native';
import { signOut } from 'firebase/auth';

import { auth } from '../firebase';
export default function HomeScreen({ user }) {
const handleLogout = async () => {
try {
await signOut(auth);
} catch (e) {
console.log(e);
}
};
return (
<View style={{ padding: 16 }}>
<Text>Usuário: {user?.email}</Text>
<Button title="Sair" onPress={handleLogout} />
</View>
);
}