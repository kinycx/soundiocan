<template>
  <v-card
    variant="outlined"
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
          @update:model-value="$emit('updateVolume', $event)"
        />
      </v-col>
    </v-row>
  </v-card>
</template>

<script setup lang="ts">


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
