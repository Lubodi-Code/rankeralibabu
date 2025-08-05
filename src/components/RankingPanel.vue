<template>
  <div class="punk-ranking-container">
    <!-- Background Effects -->
    <div class="bg-effects">
      <div class="grid-pattern"></div>
      <div class="glow-lines"></div>
    </div>

    <div class="ranking-panel">
      <!-- Header -->
      <div class="header-section">
        <h2 class="main-title">
          <span class="title-text">RANKINGS</span>
          <span class="title-accent">★</span>
        </h2>
        <div class="subtitle-bar">
          <div class="bar-line"></div>
          <span class="subtitle">LEADERBOARD</span>
          <div class="bar-line"></div>
        </div>
      </div>

      <!-- Character List -->
      <ul class="character-list">
        <li 
          v-for="(character, index) in sortedCharacters" 
          :key="character.id" 
          :class="['character-item', { 
            'first-place': index === 0,
            'second-place': index === 1,
            'third-place': index === 2
          }]"
        >
          <!-- Rank Badge -->
          <div class="rank-badge">
            <div class="rank-number">{{ index + 1 }}</div>
          </div>

          <!-- Character Content -->
          <div class="character-content">
            <!-- Rank Icon -->
            <div class="rank-icon">
              <svg v-if="index === 0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy-icon lucide-trophy gold-crown"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/></svg>
              <svg v-else-if="index === 1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy-icon lucide-trophy silver-medal"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/></svg>
              <svg v-else-if="index === 2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy-icon lucide-trophy bronze-medal"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/></svg>
              <span v-else class="rank-text">#{{ index + 1 }}</span>
            </div>

            <!-- Character Image -->
            <div class="image-container">
              <img 
                :src="character.imageUrl" 
                :alt="character.name" 
                class="character-image"
              >
              <div class="image-glow"></div>
            </div>

            <!-- Character Info -->
            <div class="character-info">
              <h3 class="character-name">{{ character.name }}</h3>
              
              <!-- Rating Display -->
              <div class="rating-display">
                <div class="stars-container">
                  <svg 
                    v-for="n in 5" 
                    :key="n"
                    :class="[
                      'star-icon',
                      { 'star-active': n <= Math.floor(character.averageRating || 0) }
                    ]" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
                </div>
                <div class="rating-info">
                  <span class="rating-value">
                    {{ character.averageRating ? character.averageRating.toFixed(2) : 'N/A' }}
                  </span>
                  <span class="vote-count">
                    ({{ character.ratingCount }} VOTES)
                  </span>
                </div>
              </div>

              <!-- Mobile-Friendly Rating Section -->
              <div class="rating-section">
                <div class="rating-label">RATE THIS CHARACTER:</div>
                <div class="rating-buttons">
                  <button
                    v-for="n in 5"
                    :key="n"
                    @click="rateCharacter(character.id, n)"
                    :class="[
                      'rating-btn',
                      { 'rating-btn-selected': userRatings[character.id] === n }
                    ]"
                  >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
                    <span>{{ n }}</span>
                  </button>
                </div>
                <button
                  v-if="userRatings[character.id]"
                  @click="submitRating(character.id)"
                  class="submit-rating-btn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy-icon lucide-trophy"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/></svg>
                  SUBMIT VOTE
                </button>
              </div>
            </div>
          </div>

          <!-- Trending Badge -->
          <div v-if="character.trending" class="trending-badge">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy-icon lucide-trophy"><path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"/><path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"/><path d="M18 9h1.5a1 1 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"/><path d="M6 9H4.5a1 1 0 0 1 0-5H6"/></svg>
            <span>HOT</span>
          </div>
        </li>
      </ul>

      <!-- Footer -->
      <div class="footer-section">
        <div class="footer-line"></div>
        <p class="footer-text">⚡ PUNK RANKING SYSTEM ⚡</p>
      </div>
    </div>
  </div>
</template>

<script>
import { db, auth } from '@/firebase';
import { collection, doc, updateDoc, onSnapshot, query } from 'firebase/firestore';

export default {
  name: 'PunkRankingPanel',
  data() {
    return {
      characters: [],
      userRatings: {}, // Stores user's selected rating for each character
      sortOrder: 'top', // Default sort order
    };
  },
  computed: {
    sortedCharacters() {
      return [...this.characters].sort((a, b) => {
        switch (this.sortOrder) {
          case 'highest-rated':
            return (b.averageRating || 0) - (a.averageRating || 0);
          case 'most-voted':
            return (b.ratingCount || 0) - (a.ratingCount || 0);
          case 'top':
          default:
            return this.calculateWeightedRank(b) - this.calculateWeightedRank(a);
        }
      });
    },
  },
  created() {
    this.fetchCharactersRealtime();
  },
  methods: {
    fetchCharactersRealtime() {
      const q = query(collection(db, 'characters'));
      onSnapshot(q, (snapshot) => {
        this.characters = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
      });
    },
    
    rateCharacter(characterId, rating) {
      this.userRatings[characterId] = rating;
    },

    async submitRating(characterId) {
      const rating = this.userRatings[characterId];
      if (!rating) return;

      const user = auth.currentUser;
      if (!user) {
        alert('You must be logged in to vote.');
        return;
      }

      const characterRef = doc(db, 'characters', characterId);
      const character = this.characters.find(c => c.id === characterId);

      if (character) {
        const newRatings = { ...character.ratings, [user.uid]: rating };
        const ratingValues = Object.values(newRatings);
        const newRatingCount = ratingValues.length;
        const newAverageRating = ratingValues.reduce((sum, r) => sum + r, 0) / newRatingCount;

        try {
          await updateDoc(characterRef, {
            ratings: newRatings,
            averageRating: newAverageRating,
            ratingCount: newRatingCount,
          });
          
          delete this.userRatings[characterId];
          this.showSuccessMessage();
        } catch (error) {
          console.error('Error updating rating:', error);
          alert('Failed to submit rating.');
        }
      }
    },

    calculateWeightedRank(character) {
      const C = 3.5; // Overall average rating for all characters (assumed)
      const m = 10; // Minimum votes to be listed (a prior)
      const R = character.averageRating || 0;
      const v = character.ratingCount || 0;

      return (v / (v + m)) * R + (m / (v + m)) * C;
    },

    showSuccessMessage() {
      const message = document.createElement('div');
      message.textContent = ' VOTE ENVIADO! ';
      message.className = 'success-message';
      document.body.appendChild(message);
      
      setTimeout(() => {
        document.body.removeChild(message);
      }, 2000);
    }
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@300;400;700;900&display=swap');


* {
  font-family: 'Orbitron', monospace;
}

.punk-ranking-container {
  height: 100vh;
  overflow: hidden; /* 👈 Sin scroll en el contenedor principal */
  background: linear-gradient(135deg, #1a0033 0%, #000000 50%, #1a0033 100%);
  position: relative;
}

.bg-effects {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.grid-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: 
    linear-gradient(rgba(139, 69, 197, 0.4) 1px, transparent 1px),
    linear-gradient(90deg, rgba(139, 69, 197, 0.4) 1px, transparent 1px);
  background-size: 25px 25px;
  animation: gridMove 20s linear infinite;
}

.glow-lines {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #8b5cf6 0%, #ffffff 50%, #8b5cf6 100%);
  animation: pulse 2s ease-in-out infinite alternate;
}

.glow-lines::after {
  content: '';
  position: absolute;
  bottom: -100vh;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #8b5cf6 0%, #ffffff 50%, #8b5cf6 100%);
  animation: pulse 2s ease-in-out infinite alternate;
}

@keyframes gridMove {
  0% { transform: translate(0, 0); }
  100% { transform: translate(25px, 25px); }
}

@keyframes pulse {
  0% { opacity: 0.5; }
  100% { opacity: 1; }
}

.ranking-panel {
  position: relative;
  z-index: 10;
  padding: 1rem;
  color: white;
  width: 100%;
  height: 100vh;
  box-sizing: border-box;
  overflow-y: auto; /* Permite scroll interno */
  
  /* 👈 Oculta la barra de scroll completamente */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* Internet Explorer 10+ */
}

.header-section {
  text-align: center;
  margin-bottom: 3rem;
}

.main-title {
  position: relative;
  margin-bottom: 1rem;
}

.title-text {
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 900;
  background: linear-gradient(45deg, #8b5cf6, #ffffff, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  display: inline-block;
  animation: titleGlow 3s ease-in-out infinite alternate;
}

.title-accent {
  position: absolute;
  top: -0.5rem;
  right: -1rem;
  font-size: 2rem;
  color: #8b5cf6;
  animation: starPulse 1.5s infinite;
}

.subtitle-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.bar-line {
  height: 2px;
  width: 4rem;
  background: linear-gradient(90deg, transparent, #8b5cf6, transparent);
}

.subtitle {
  color: #a855f7;
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: 0.3em;
  text-transform: uppercase;
}

@keyframes titleGlow {
  0% { filter: brightness(1) drop-shadow(0 0 5px rgba(139, 92, 246, 0.3)); }
  100% { filter: brightness(1.2) drop-shadow(0 0 20px rgba(139, 92, 246, 0.6)); }
}

@keyframes starPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.character-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.character-item {
  position: relative;
  margin-bottom: 2rem;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(0, 0, 0, 0.8));
  border: 2px solid rgba(139, 92, 246, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  overflow: hidden;
}

.character-item:hover {
  transform: translateY(-5px) scale(1.02);
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow: 
    0 20px 40px rgba(139, 92, 246, 0.3),
    0 0 30px rgba(139, 92, 246, 0.2);
}

.first-place {
  border-color: rgba(255, 215, 0, 0.6);
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(0, 0, 0, 0.8));
}

.first-place:hover {
  border-color: rgba(255, 215, 0, 0.8);
  box-shadow: 
    0 20px 40px rgba(255, 215, 0, 0.3),
    0 0 30px rgba(255, 215, 0, 0.2);
}

.second-place {
  border-color: rgba(192, 192, 192, 0.6);
}

.third-place {
  border-color: rgba(205, 127, 50, 0.6);
}

.rank-badge {
  position: absolute;
  top: -15px;
  left: -15px;
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, #7c3aed, #5b21b6);
  border: 3px solid white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
  transform: rotate(-10deg);
  transition: transform 0.3s ease;
}

.character-item:hover .rank-badge {
  transform: rotate(0deg) scale(1.1);
}

.rank-number {
  font-size: 1.2rem;
  font-weight: 900;
  color: white;
}

.character-content {
  display: flex;
  align-items: center;
  padding: 1.5rem;
  gap: 1.5rem;
}

.rank-icon {
  flex-shrink: 0;
  font-size: 2rem;
  width: 3rem;
  text-align: center;
}

.gold-crown {
  color: #ffd700;
  filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
}

.silver-medal {
  color: #c0c0c0;
  filter: drop-shadow(0 0 10px rgba(192, 192, 192, 0.5));
}

.bronze-medal {
  color: #cd7f32;
  filter: drop-shadow(0 0 10px rgba(205, 127, 50, 0.5));
}

.rank-text {
  font-size: 1.5rem;
  font-weight: 900;
  color: #8b5cf6;
}

.image-container {
  position: relative;
  flex-shrink: 0;
}

.character-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.character-item:hover .character-image {
  border-color: #8b5cf6;
  transform: scale(1.05);
}

.image-glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent, rgba(139, 92, 246, 0.3), transparent);
  border-radius: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.character-item:hover .image-glow {
  opacity: 1;
}

.character-info {
  flex: 1;
  min-width: 0;
}

.character-name {
  font-size: 1.5rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin: 0 0 1rem 0;
  color: white;
  transition: color 0.3s ease;
}

.character-item:hover .character-name {
  color: #a855f7;
}

.rating-display {
  margin-bottom: 1.5rem;
}

.stars-container {
  display: flex;
  gap: 0.25rem;
  margin-bottom: 0.5rem;
}

.star-icon {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.star-active {
  color: #ffd700;
  filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.5));
}

.rating-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.rating-value {
  font-size: 1.3rem;
  font-weight: 900;
  color: #8b5cf6;
}

.vote-count {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 600;
}

.rating-section {
  margin-top: 1rem;
}

.rating-label {
  font-size: 0.9rem;
  font-weight: 700;
  color: #a855f7;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.75rem;
  display: block;
}

.rating-buttons {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.rating-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  padding: 0.75rem;
  min-width: 60px;
  background: rgba(0, 0, 0, 0.5);
  border: 2px solid rgba(139, 92, 246, 0.3);
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 700;
  font-size: 0.9rem;
}

.rating-btn:hover {
  border-color: #8b5cf6;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
}

.rating-btn-selected {
  background: linear-gradient(45deg, #7c3aed, #5b21b6);
  border-color: white;
  color: white;
  transform: scale(1.05);
}

.submit-rating-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(45deg, #059669, #047857);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  cursor: pointer;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all 0.3s ease;
  animation: submitPulse 2s ease-in-out infinite;
}

.submit-rating-btn:hover {
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 10px 25px rgba(5, 150, 105, 0.4);
  border-color: white;
}

@keyframes submitPulse {
  0%, 100% { box-shadow: 0 0 0 rgba(5, 150, 105, 0.4); }
  50% { box-shadow: 0 0 20px rgba(5, 150, 105, 0.6); }
}

.trending-badge {
  position: absolute;
  top: 15px;
  right: 15px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: linear-gradient(45deg, #dc2626, #991b1b);
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  font-size: 0.8rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  animation: trendingGlow 1.5s ease-in-out infinite alternate;
}

@keyframes trendingGlow {
  0% { box-shadow: 0 0 5px rgba(220, 38, 38, 0.5); }
  100% { box-shadow: 0 0 20px rgba(220, 38, 38, 0.8); }
}

.footer-section {
  margin-top: 4rem;
  text-align: center;
}

.footer-line {
  height: 2px;
  background: linear-gradient(90deg, transparent, #8b5cf6, transparent);
  margin-bottom: 1rem;
}

.footer-text {
  color: #a855f7;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  margin: 0;
}

/* Success Message */
:global(.success-message) {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(45deg, #059669, #047857);
  color: white;
  padding: 1rem 2rem;
  border: 2px solid white;
  font-weight: 900;
  font-size: 1.2rem;
  z-index: 1000;
  animation: successFade 2s ease-in-out;
}

@keyframes successFade {
  0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
  20%, 80% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .character-content {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .rating-buttons {
    justify-content: center;
  }
  
  .rating-info {
    justify-content: center;
  }
  
  .character-image {
    width: 80px;
    height: 80px;
  }
  
  .rank-badge {
    position: relative;
    top: 0;
    left: 0;
    margin-bottom: 1rem;
  }
}

@media (max-width: 480px) {
  .ranking-panel {
    padding: 1rem 0.5rem;
  }
  
  .character-item {
    margin-bottom: 1.5rem;
  }
  
  .character-content {
    padding: 1rem;
  }
  
  .rating-btn {
    min-width: 50px;
    padding: 0.5rem;
  }
}

.ranking-panel::-webkit-scrollbar {
  display: none;
}

/* También asegúrate de que el body no tenga scroll */
body {
  overflow: hidden;
}

/* Y si usas un wrapper global */
html {
  overflow: hidden;
}
</style>