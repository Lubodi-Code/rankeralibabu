<template>
  <div class="p-8 bg-gray-800 rounded-lg shadow-xl text-gray-100">
    <h2 class="mb-6 text-2xl font-bold text-center text-purple-400">Sign Up</h2>
    <form @submit.prevent="signUp" class="space-y-6">
      <input type="email" v-model="email" placeholder="Email" required class="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-gray-700 text-gray-100" />
      <input type="password" v-model="password" placeholder="Password" required class="w-full px-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 bg-gray-700 text-gray-100" />
      <button type="submit" class="w-full px-4 py-2 text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition duration-300">Sign Up</button>
    </form>
    <p v-if="error" class="mt-4 text-red-500 text-center">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { useRouter } from 'vue-router';

const router = useRouter();
const email = ref('');
const password = ref('');
const error = ref('');

const signUp = async () => {
  try {
    await createUserWithEmailAndPassword(auth, email.value, password.value);
    router.push('/rank');
  } catch (err) {
    console.error("Sign up error:", err.code, err.message);
    switch (err.code) {
      case 'auth/email-already-in-use':
        error.value = 'This email is already in use.';
        break;
      case 'auth/invalid-email':
        error.value = 'Please enter a valid email address.';
        break;
      case 'auth/weak-password':
        error.value = 'The password must be at least 6 characters long.';
        break;
      default:
        error.value = `An unknown error occurred: ${err.message}`;
    }
  }
};
</script>