<template>
  <v-row 
    cols="12" 
    class="mb-2"
    no-gutters
  >
    <v-col cols="12">
      <v-progress-linear
        v-if="!slider"
        :model-value="percentage"
        :color="color || 'primary'"
        hide-details
        :height="6"
        clickable
        :disabled="!loaded"
        rounded
        class="progress-bar"
        @click="$emit('setPosition')"
      />
      <v-slider
        v-else
        :model-value="percentage"
        :color="color || 'primary'"
        hide-details
        :height="6"
        clickable
        :disabled="!loaded"
        thumb-size="16"
        track-size="6"
        class="progress-slider"
        @click="$emit('setPosition')"
        @update:model-value="$emit('setPosition')"
      />
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
defineProps({
  slider: { type: Boolean, default: false },
  percentage: { type: Number, required: true },
  color: { type: String, default: null },
  loaded: { type: Boolean, required: true },
})

defineEmits<{
  setPosition: []
}>()
</script>

<style scoped>
.progress-bar,
.progress-slider {
  transition: all 0.3s ease;
}

.progress-bar:hover,
.progress-slider:hover {
  transform: scaleY(1.2);
}
</style>
