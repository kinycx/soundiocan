<template>
  <v-menu
    v-if="showSpeedControl"
    offset-y
    close-on-content-click
  >
    <template #activator="{ props: menuProps }">
      <v-chip
        size="x-small"
        variant="outlined"
        :color="color || 'primary'"
        class="speed-control-chip"
        v-bind="menuProps"
      >
        <v-icon
          size="12"
          class="mr-1"
        >
          mdi-speedometer
        </v-icon>
        {{ playbackSpeed }}x
      </v-chip>
    </template>
    <v-list
      density="compact"
      class="speed-menu"
    >
      <v-list-item
        v-for="option in speedOptions"
        :key="option.value"
        :class="{ 'v-list-item--active': playbackSpeed === option.value }"
        @click="$emit('changeSpeed', option.value)"
      >
        <v-list-item-title class="text-center">
          {{ option.label }}
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineProps({
  showSpeedControl: { type: Boolean, default: true },
  playbackSpeed: { type: Number, required: true },
  color: { type: String, default: null },
})

defineEmits<{
  changeSpeed: [speed: number]
}>()

const speedOptions = computed(() => [
  { value: 0.25, label: '0.25x' },
  { value: 0.5, label: '0.5x' },
  { value: 0.75, label: '0.75x' },
  { value: 1.0, label: '1x' },
  { value: 1.25, label: '1.25x' },
  { value: 1.5, label: '1.5x' },
  { value: 1.75, label: '1.75x' },
  { value: 2.0, label: '2x' },
])
</script>

<style scoped>
.speed-control-chip {
  cursor: pointer;
  transition: all 0.2s ease;
  flex: 0 0 auto;
}

.speed-control-chip:hover {
  transform: scale(1.05);
}

.speed-menu {
  min-width: 80px;
  background: rgba(33, 33, 33, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.speed-menu .v-list-item {
  min-height: 32px;
  font-size: 0.8rem;
}

.speed-menu .v-list-item--active {
  background-color: rgba(var(--v-theme-primary), 0.2);
}

@media (max-width: 600px) {
  .speed-control-chip {
    font-size: 0.6rem !important;
    height: 18px !important;
    padding: 0 4px !important;
    min-width: auto !important;
    flex: 0 0 auto !important;
  }
  
  .speed-control-chip .v-icon {
    font-size: 10px !important;
    margin-right: 2px !important;
  }
}
</style>
