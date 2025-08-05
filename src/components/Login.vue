<template>
  <div class="p-8 bg-gray-800 rounded-lg shadow-xl text-gray-100">
    <h2 class="mb-6 text-2xl font-bold text-center text-purple-400">Login</h2>
    <form @submit.prevent="login" class="space-y-6">
      <input type="email" v-model="email" placeholder="Email" required class="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-gray-700 text-gray-100" />
      <input type="password" v-model="password" placeholder="Password" required class="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-gray-700 text-gray-100" />
      <button type="submit" class="w-full px-4 py-2 text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition duration-300">Login</button>
    </form>
    <button @click="loginWithGoogle" class="w-full px-4 py-2 mt-4 text-white bg-red-700 rounded-lg hover:bg-red-800 transition duration-300">Login with Google</button>
    <p v-if="error" class="mt-4 text-red-500 text-center">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from '../firebase';
import { useRouter } from 'vue-router';

const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref('');

const login = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value);
    router.push('/rank');
  } catch (err) {
    console.error("Login error:", err.code, err.message);
    switch (err.code) {
      case 'auth/user-not-found':
        error.value = 'No user found with this email.';
        break;
      case 'auth/wrong-password':
        error.value = 'Incorrect password.';
        break;
      default:
        error.value = `An unknown error occurred: ${err.message}`;
    }
  }
};

const loginWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
    router.push('/rank');
  } catch (err) {
    console.error("Google login error:", err.code, err.message);
    error.value = `An unknown error occurred: ${err.message}`;
  }
};
</script>