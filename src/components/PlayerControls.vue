<template>
  <v-col
    cols="6"
    sm="6"
    md="3"
    class="controls-section"
  >
    <v-row
      justify="center"
      align="center"
      class="mb-1 controls-row"
      no-gutters
    >
      <v-col cols="auto">
        <v-btn
          icon="mdi-rewind"
          variant="text"
          size="large"
          :color="color || 'primary'"
          class="control-btn"
          @click="$emit('rewind')"
        />
      </v-col>
      <v-col cols="auto">
        <v-btn
          size="x-large"
          icon="mdi-pause"
          variant="elevated"
          :color="color || 'primary'"
          class="play-pause-btn"
          elevation="2"
          @click="$emit('togglePlay')"
        >
          <v-icon size="x-large">
            {{ (!playing || paused) ? playIcon : pauseIcon }}
          </v-icon>
        </v-btn>
      </v-col>
      <v-col cols="auto">
        <v-btn
          icon="mdi-fast-forward"
          variant="text"
          size="large"
          :color="color || 'primary'"
          class="control-btn"
          @click="$emit('fastForward')"
        />
      </v-col>
    </v-row>
    <v-row
      justify="center"
      align="center"
      no-gutters
    >
      <v-chip
        variant="outlined"
        size="small"
        :color="color || 'primary'"
        class="time-display"
      >
        {{ currentTime }} / {{ duration }}
      </v-chip>
    </v-row>
  </v-col>
</template>

<script setup lang="ts">
defineProps({
  playing: { type: Boolean, required: true },
  paused: { type: Boolean, required: true },
  currentTime: { type: String, required: true },
  duration: { type: String, required: true },
  color: { type: String, default: null },
  playIcon: { type: String, default: 'mdi-play' },
  pauseIcon: { type: String, default: 'mdi-pause' },
})

defineEmits<{
  rewind: []
  fastForward: []
  togglePlay: []
}>()
</script>

<style scoped>
.controls-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.controls-row {
  display: flex !important;
  flex-direction: row !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
  justify-content: center !important;
}

.control-btn {
  transition: all 0.2s ease;
}

.control-btn:hover {
  transform: scale(1.1);
}

.play-pause-btn {
  transition: all 0.3s ease;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.play-pause-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.time-display {
  font-family: 'Roboto Mono', monospace;
  font-size: 0.75rem;
  font-weight: 500;
}

@media (max-width: 600px) {
  .controls-section {
    margin-bottom: 8px;
  }
  
  .controls-row {
    flex-wrap: nowrap !important;
    justify-content: center !important;
    display: flex !important;
    flex-direction: row !important;
  }
  
  .controls-row .v-col {
    flex: 0 0 auto !important;
  }
  
  .control-btn {
    min-width: 32px !important;
    width: 32px !important;
    height: 32px !important;
    margin: 0 1px !important;
    flex: 0 0 auto;
  }
  
  .control-btn .v-icon {
    font-size: 18px !important;
  }
  
  .play-pause-btn {
    min-width: 40px !important;
    width: 40px !important;
    height: 40px !important;
    margin: 0 3px !important;
    flex: 0 0 auto;
  }
  
  .play-pause-btn .v-icon {
    font-size: 24px !important;
  }
  
  .time-display {
    margin-top: 3px;
    font-size: 0.65rem !important;
    padding: 2px 6px !important;
    height: auto !important;
    min-height: 20px !important;
  }
}
</style>
