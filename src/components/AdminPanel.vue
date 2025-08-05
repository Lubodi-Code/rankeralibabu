<template>
  <div class="admin-panel bg-gray-800 text-gray-100">
    <h2 class="text-purple-400">Admin Panel</h2>
    <div v-if="isAdmin">
      <form @submit.prevent="editingCharacter ? updateCharacter() : addCharacter()" class="bg-gray-700">
        <input type="text" v-model="characterName" placeholder="Character Name" required class="bg-gray-600 text-gray-100 border-gray-500 focus:ring-purple-500">
        <input type="file" @change="handleImageUpload" accept="image/*" class="bg-gray-600 text-gray-100 border-gray-500 focus:ring-purple-500">
        <button type="submit" class="bg-purple-600 hover:bg-purple-700">{{ editingCharacter ? 'Update Character' : 'Add Character' }}</button>
        <button type="button" @click="cancelEdit" v-if="editingCharacter" class="bg-gray-500 hover:bg-gray-600">Cancel Edit</button>
      </form>

      <h3 class="text-purple-400">Characters</h3>
      <ul>
        <li v-for="character in characters" :key="character.id" class="bg-gray-700 border-gray-600">
          <img :src="character.imageUrl" alt="Character Image" width="50">
          {{ character.name }} - Rating: {{ character.averageRating ? character.averageRating.toFixed(2) : 'N/A' }}
          <div class="flex flex-wrap justify-end gap-2 mt-2 sm:mt-0">
            <button @click="editCharacter(character)" class="bg-green-600 hover:bg-green-700">Edit</button>
            <button @click="deleteCharacter(character)" class="bg-red-600 hover:bg-red-700">Delete</button>
          </div>
        </li>
      </ul>
    </div>
    <p v-else class="text-red-400 text-center">You do not have admin access.</p>
  </div>
</template>

<script>
import { db, storage, auth } from '@/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

export default {
  data() {
    return {
      characterName: '',
      characterImage: null,
      characters: [],
      editingCharacter: null,
      isAdmin: false,
      adminUserId: import.meta.env.VITE_ADMIN_UID, // Your specified admin ID
    };
  },
  async created() {
    auth.onAuthStateChanged(user => {
      if (user) {
        this.isAdmin = user.uid === this.adminUserId;
      } else {
        this.isAdmin = false;
      }
    });
    this.fetchCharacters();
  },
  methods: {
    async fetchCharacters() {
      const querySnapshot = await getDocs(collection(db, 'characters'));
      this.characters = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    },
    handleImageUpload(event) {
      this.characterImage = event.target.files[0];
    },
    async addCharacter() {
      if (!this.characterName || !this.characterImage) {
        alert('Please enter character name and select an image.');
        return;
      }

      try {
        let imageUrl = '';
        if (this.characterImage) {
          const storageRef = ref(storage, `character_images/${this.characterImage.name}`);
          await uploadBytes(storageRef, this.characterImage);
          imageUrl = await getDownloadURL(storageRef);
        }

        await addDoc(collection(db, 'characters'), {
          name: this.characterName,
          imageUrl: imageUrl,
          ratings: {}, // Map to store user ratings { [userId]: rating }
          averageRating: 0,
          ratingCount: 0,
        });

        this.characterName = '';
        this.characterImage = null;
        this.fetchCharacters();
      } catch (error) {
        console.error('Error adding character:', error);
        alert('Failed to add character.');
      }
    },
    editCharacter(character) {
      this.editingCharacter = { ...character };
      this.characterName = character.name;
      this.characterImage = null; // Clear image input for edit
    },
    async updateCharacter() {
      if (!this.editingCharacter) return;

      try {
        let imageUrl = this.editingCharacter.imageUrl;
        if (this.characterImage) {
          // Delete old image if it exists and a new one is uploaded
          if (imageUrl) {
            const oldImageRef = ref(storage, imageUrl);
            await deleteObject(oldImageRef).catch(error => console.warn("Old image not found or could not be deleted:", error));
          }
          const storageRef = ref(storage, `character_images/${this.characterImage.name}`);
          await uploadBytes(storageRef, this.characterImage);
          imageUrl = await getDownloadURL(storageRef);
        }

        const characterRef = doc(db, 'characters', this.editingCharacter.id);
        await updateDoc(characterRef, {
          name: this.characterName,
          imageUrl: imageUrl,
        });

        this.cancelEdit();
        this.fetchCharacters();
      } catch (error) {
        console.error('Error updating character:', error);
        alert('Failed to update character.');
      }
    },
    async deleteCharacter(character) {
      if (confirm(`Are you sure you want to delete ${character.name}?`)) {
        try {
          // Delete image from storage
          if (character.imageUrl) {
            const imageRef = ref(storage, character.imageUrl);
            await deleteObject(imageRef);
          }
          // Delete document from Firestore
          await deleteDoc(doc(db, 'characters', character.id));
          this.fetchCharacters();
        } catch (error) {
          console.error('Error deleting character:', error);
          alert('Failed to delete character.');
        }
      }
    },
    cancelEdit() {
      this.editingCharacter = null;
      this.characterName = '';
      this.characterImage = null;
    },
  },
};
</script>

<style scoped>
.admin-panel {
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

h2, h3 {
  text-align: center;
  margin-bottom: 20px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #4a4a4a;
  border-radius: 5px;
}

form input[type="text"],
form input[type="file"] {
  padding: 10px;
  border: 1px solid #6b6b6b;
  border-radius: 4px;
}

form button {
  padding: 10px 15px;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 15px;
  margin-bottom: 10px;
  border: 1px solid #4a4a4a;
  border-radius: 5px;
}

li img {
  margin-right: 15px;
  border-radius: 4px;
  margin-bottom: 10px; /* Added for mobile spacing */
}

li button {
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  width: 100%; /* Full width buttons on mobile */
}

@media (min-width: 640px) {
  li {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  li img {
    margin-bottom: 0;
  }
  li button {
    width: auto; /* Auto width on larger screens */
  }
}
</style>
