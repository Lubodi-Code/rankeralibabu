<template>
  <div id="app" class="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
    <div v-if="user" class="w-full flex flex-col flex-grow">
      <nav class="flex flex-col sm:flex-row justify-between items-center p-4 bg-gray-800 text-gray-100 shadow-xl mb-4 space-y-4 sm:space-y-0">
        <div class="flex flex-col sm:flex-row space-y-2 sm:space-x-4 sm:space-y-0">
          <RouterLink to="/rank" class="text-purple-400 hover:text-purple-300 hover:underline">Rank Characters</RouterLink>
          <RouterLink v-if="isAdminUser" to="/admin" class="text-purple-400 hover:text-purple-300 hover:underline">Admin Panel</RouterLink>
        </div>
        <div class="flex flex-col sm:flex-row items-center space-y-2 sm:space-x-4 sm:space-y-0">
          <span class="text-gray-300">Welcome, {{ user.email }}</span>
          <button @click="signOutUser" class="px-4 py-2 bg-red-700 text-white rounded-md hover:bg-red-800 transition duration-300">Sign Out</button>
        </div>
      </nav>
      <RouterView class="flex-grow" />
    </div>
    <div v-else class="w-full max-w-md bg-gray-800 shadow-xl rounded-lg p-6 text-gray-100">
      <Login v-if="showLogin" />
      <SignUp v-else />
      <button @click="toggleForm" class="w-full mt-4 text-sm text-purple-400 hover:text-purple-300 hover:underline transition duration-300">
        {{ showLogin ? 'Need an account? Sign Up' : 'Have an account? Login' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { RouterLink, RouterView } from 'vue-router';
import { auth } from './firebase';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import Login from './components/Login.vue';
import SignUp from './components/SignUp.vue';

const user = ref(null);
const isAdminUser = ref(false);
const showLogin = ref(true);
const ADMIN_UID = 'hPuarCBgSdhxdDR6gG5vwITykqB3'; // This should match the adminUserId in server/routes/characters.js

onMounted(() => {
  onAuthStateChanged(auth, (currentUser) => {
    user.value = currentUser;
    if (currentUser && currentUser.uid === ADMIN_UID) {
      isAdminUser.value = true;
    } else {
      isAdminUser.value = false;
    }
  });
});

/**
 * Signs the user out of their Firebase account, then displays an alert box
 * indicating success or failure.
 */
const signOutUser = async () => {
  try {
    await signOut(auth);
    alert('Signed out successfully!');
  } catch (error) {
    console.error('Error signing out:', error);
    alert('Error signing out.');
  }
};

const toggleForm = () => {
  showLogin.value = !showLogin.value;
};
</script>

<style>
/* You can keep global styles here or move them to main.css */
</style>
