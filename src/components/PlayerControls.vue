<template>
  <v-row class="flex justify-center">
    <v-btn-group
      variant="text"
      class="mb-1"
    >
      <v-btn
        icon="mdi-rewind"
        variant="text"
        :color="color || 'primary'"
        @click="$emit('rewind')"
      />
      <v-btn
        icon="mdi-pause"
        variant="elevated"
        :color="color || 'primary'"
        @click="$emit('togglePlay')"
        rounded="circle"
      >
        <v-icon>
          {{ (!playing || paused) ? playIcon : pauseIcon }}
        </v-icon>
      </v-btn>
      <v-btn
        icon="mdi-fast-forward"
        variant="text"
        :color="color || 'primary'"
        @click="$emit('fastForward')"
      />
    </v-btn-group>
  </v-row>

  <v-row class="flex justify-center">
    <v-chip
      variant="outlined"
      size="small"
      :color="color || 'primary'"
    >
      {{ currentTime }} / {{ duration }}
    </v-chip>
  </v-row>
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

