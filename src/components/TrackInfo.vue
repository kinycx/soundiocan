<template>
  <v-col
    cols="6"
    sm="6"
    md="6"
    class="track-info-section"
  >
    <v-row
      justify="start"
      align="center"
      no-gutters
      class="track-info-row"
    >
      <v-col 
        cols="4"
        sm="3"
        class="album-art-container"
      >
        <v-card
          class="album-art-card"
          elevation="4"
          rounded="lg"
        >
          <v-img
            aspect-ratio="1/1"
            :src="image || defaultAlbumArt"
            height="80"
            cover
            class="album-art"
          >
            <template #placeholder>
              <div class="d-flex align-center justify-center fill-height">
                <v-icon
                  size="40"
                  :color="color || 'primary'"
                >
                  mdi-music-note
                </v-icon>
              </div>
            </template>
          </v-img>
        </v-card>
      </v-col>

      <v-col 
        cols="8"
        sm="9"
        class="track-details pl-2"
      >
        <v-card-title class="text-h6 pa-0 mb-1 track-title">
          {{ title }}
        </v-card-title>

        <v-card-subtitle 
          v-if="subtitle" 
          class="pa-0 track-subtitle"
        >
          {{ subtitle }}
        </v-card-subtitle>
        
        <div 
          v-if="loaded"
          class="track-status mt-1"
        >
          <div class="status-chips-container">
            <v-chip
              size="x-small"
              variant="outlined"
              :color="playing ? 'success' : 'default'"
              class="status-chip"
            >
              {{ playing ? 'Playing' : paused ? 'Paused' : 'Ready' }}
            </v-chip>
            
            <SpeedControl
              :show-speed-control="showSpeedControl"
              :playback-speed="playbackSpeed"
              :color="color"
              @change-speed="$emit('changeSpeed', $event)"
            />
          </div>
        </div>
      </v-col>
    </v-row>
  </v-col>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import SpeedControl from './SpeedControl.vue'

defineProps({
  image: { type: String, default: null },
  title: { type: String, required: true },
  subtitle: { type: String, default: null },
  color: { type: String, default: null },
  loaded: { type: Boolean, required: true },
  playing: { type: Boolean, required: true },
  paused: { type: Boolean, required: true },
  showSpeedControl: { type: Boolean, default: true },
  playbackSpeed: { type: Number, required: true },
})

defineEmits<{
  changeSpeed: [speed: number]
}>()

const defaultAlbumArt = computed(() => 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjNDI0MjQyIi8+CjxwYXRoIGQ9Ik01MCA3NUMzNi4xOTI5IDc1IDI1IDYzLjgwNzEgMjUgNTBDMjUgMzYuMTkyOSAzNi4xOTI5IDI1IDUwIDI1QzYzLjgwNzEgMjUgNzUgMzYuMTkyOSA3NSA1MEM3NSA2My44MDcxIDYzLjgwNzEgNzUgNTAgNzVaIiBmaWxsPSIjNjE2MTYxIi8+CjxwYXRoIGQ9Ik01MCA2MEM0MS43MTU3IDYwIDM1IDUzLjI4NDMgMzUgNDVDMzUgMzYuNzE1NyA0MS43MTU3IDMwIDUwIDMwQzU4LjI4NDMgMzAgNjUgMzYuNzE1NyA2NSA0NUM2NSA1My4yODQzIDU4LjI4NDMgNjAgNTAgNjBaIiBmaWxsPSIjMzMzMzMzIi8+Cjwvc3ZnPgo=')
</script>

<style scoped>
.album-art-card {
  transition: all 0.3s ease;
  background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
}

.album-art-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
}

.album-art {
  border-radius: 8px;
}

.track-title {
  font-weight: 600;
  line-height: 1.2;
  color: rgba(255, 255, 255, 0.9);
}

.track-subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.875rem;
}

.track-status {
  opacity: 0.8;
}

.status-chips-container {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: nowrap;
}

.status-chip {
  flex: 0 0 auto;
}

@media (max-width: 600px) {
  .track-info-section {
    margin-top: 0;
  }
  
  .album-art-container {
    margin-bottom: 0;
  }
  
  .track-details {
    text-align: left;
    padding-left: 8px !important;
  }
  
  /* Ensure image and title stay in same row on mobile */
  .track-info-row {
    flex-wrap: nowrap !important;
    align-items: center !important;
  }
  
  .album-art-container {
    flex: 0 0 auto;
    max-width: 70px;
  }
  
  .track-details {
    flex: 1 1 auto;
    min-width: 0; /* Allows text to truncate if needed */
    padding-left: 8px !important;
  }
  
  .track-title {
    font-size: 0.85rem !important;
    line-height: 1.1 !important;
  }
  
  .track-subtitle {
    font-size: 0.7rem !important;
  }
  
  .album-art-card {
    width: 45px;
    height: 45px;
  }
  
  .album-art {
    height: 45px !important;
  }
  
  .track-status {
    margin-top: 4px !important;
  }
  
  .status-chips-container {
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
    flex-wrap: nowrap !important;
    overflow: hidden;
  }
  
  .status-chip {
    font-size: 0.6rem !important;
    height: 18px !important;
    padding: 0 4px !important;
    flex: 0 0 auto !important;
  }
}
</style>
