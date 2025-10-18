// src/firebase.js

// Importa o SDK principal do Firebase
import { initializeApp } from "firebase/app";
// Importa o módulo de autenticação
import { getAuth } from "firebase/auth";

// Configuração do seu projeto (mantém igual)
const firebaseConfig = {
  apiKey: "AIzaSyC51YeS3KneXkhnh3Oo5acQHwzZY_pMiS8",
  authDomain: "aula9-5bc6f.firebaseapp.com",
  projectId: "aula9-5bc6f",
  storageBucket: "aula9-5bc6f.firebasestorage.app",
  messagingSenderId: "1077710130047",
  appId: "1:1077710130047:web:543c8f44c89d234012e84a"
};

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig);

// Cria e exporta a instância de autenticação
export const auth = getAuth(app);
