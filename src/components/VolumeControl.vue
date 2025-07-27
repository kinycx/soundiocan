<template>
  <v-col
    v-if="!mobile"
    cols="12"
    md="3"
    class="volume-section"
  >
    <v-card
      variant="outlined"
      class="volume-card pa-3"
      rounded="lg"
    >
      <v-row
        align="center"
        no-gutters
      >
        <v-col cols="2">
          <v-btn
            variant="text"
            icon
            size="small"
            :color="color || 'primary'"
            @click="$emit('mute')"
          >
            <v-icon>
              {{ isMuted ? volumeMuteIcon : volumeHighIcon }}
            </v-icon>
          </v-btn>
        </v-col>
        <v-col cols="10">
          <v-slider
            :model-value="playerVolume"
            :color="color || 'primary'"
            thumb-size="12"
            track-size="4"
            hide-details
            max="1"
            step="0.01"
            min="0"
            density="compact"
            class="volume-slider"
            @update:model-value="$emit('updateVolume', $event)"
          />
        </v-col>
      </v-row>
    </v-card>
  </v-col>
</template>

<script setup lang="ts">
import { useDisplay } from 'vuetify'

const { mobile } = useDisplay()

defineProps({
  playerVolume: { type: Number, required: true },
  isMuted: { type: Boolean, required: true },
  color: { type: String, default: null },
  volumeHighIcon: { type: String, default: 'mdi-volume-high' },
  volumeMuteIcon: { type: String, default: 'mdi-volume-mute' },
})

defineEmits<{
  mute: []
  updateVolume: [volume: number]
}>()
</script>

<style scoped>
.volume-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);
  transition: all 0.3s ease;
}

.volume-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.volume-slider {
  margin-left: 8px;
}

@media (max-width: 960px) {
  .volume-section {
    margin-top: 16px;
  }
}
</style>
