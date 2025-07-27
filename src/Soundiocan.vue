<template>
  <v-footer
    app
    order="-1"
    :color="backgroundColor"
    elevation="8"
  >
    <v-sheet
      :color="backgroundColor"
      width="100%"
      height="100%"
      class="pa-2"
    >
      <!-- Progress Bar Section -->
      <ProgressBar
        :slider="slider"
        :percentage="percentage"
        :color="color"
        :loaded="loaded"
        @set-position="setPosition"
      />

      <!-- Main Player Section -->
      <v-row
        align="center"
        justify="space-between"
        no-gutters
      >  
        <v-col
          cols="6"
          sm="6"
          md="3"
        >
          <!-- Control Buttons Section -->
          <PlayerControls
            :playing="playing"
            :paused="paused"
            :current-time="currentTime"
            :duration="duration"
            :color="color"
            :play-icon="playIcon"
            :pause-icon="pauseIcon"
            @rewind="rewind"
            @fast-forward="fastForward"
            @toggle-play="playing ? pause() : play()"
          />
        </v-col>
        <!-- Track Info Section -->
        <v-col
          cols="6"
          sm="6"
          md="6"
        >
          <TrackInfo
            :image="image"
            :title="title"
            :subtitle="subtitle"
            :color="color"
            :loaded="loaded"
            :playing="playing"
            :paused="paused"
            :show-speed-control="showSpeedControl"
            :playback-speed="playbackSpeed"
            @change-speed="changePlaybackSpeed"
          />
        </v-col>
        <v-col
          v-if="!mobile"
          cols="12"
          md="3"
        >
          <!-- Volume Control Section -->
          <VolumeControl
            :player-volume="playerVolume"
            :is-muted="isMuted"
            :color="color"
            :volume-high-icon="volumeHighIcon"
            :volume-mute-icon="volumeMuteIcon"
            @mute="mute"
            @update-volume="updateVolume"
          />
        </v-col>
      </v-row>
    </v-sheet>
  </v-footer>

  <audio
    id="player"
    ref="player"
    :src="file"
    @ended="ended"
    @canplay="canPlay"
  />
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, PropType } from 'vue'
import { useDisplay } from 'vuetify'

import ProgressBar from './components/ProgressBar.vue'
import PlayerControls from './components/PlayerControls.vue'
import TrackInfo from './components/TrackInfo.vue'
import VolumeControl from './components/VolumeControl.vue'

const { mobile } = useDisplay()

// Props
const props = defineProps({
  slider: { type: Boolean, default: false },
  image: { type: String, default: null },
  title: { type: String, default: 'No current playing...' },
  subtitle: { type: String },
  file: { type: String, default: null },
  autoPlay: { type: Boolean, default: false },
  ended: { type: Function as PropType<(payload: Event) => void>, default: () => {} },
  canPlay: { type: Function as PropType<(payload: Event) => void>, default: () => {} },
  color: { type: String, default: null },
  backgroundColor: { type: String, default: '#212121' },
  playIcon: { type: String, default: 'mdi-play' },
  pauseIcon: { type: String, default: 'mdi-pause' },
  stopIcon: { type: String, default: 'mdi-stop' },
  volumeHighIcon: { type: String, default: 'mdi-volume-high' },
  volumeMuteIcon: { type: String, default: 'mdi-volume-mute' },
  showSpeedControl: { type: Boolean, default: true },
})

// Utility function
const formatTime = (second: number): string =>
  new Date(second * 1000).toISOString().slice(11, 19)

// Data
const firstPlay = ref(true)
const isMuted = ref(false)
const isOnRepeat = ref(false)
const loaded = ref(false)
const playing = ref(false)
const paused = ref(false)
const percentage = ref(0)
const currentTime = ref('00:00:00')
const totalDuration = ref(0)
const playerVolume = ref(0.5)
const playbackSpeed = ref(1.0)
const audio = ref<HTMLAudioElement | null>(null)

// Computed
const duration = computed(() => (audio.value ? formatTime(totalDuration.value) : ''))

// Watchers
watch(playerVolume, (v) => {
  isMuted.value = v <= 0
  if (audio.value) audio.value.volume = v
})

watch(playbackSpeed, (newSpeed) => {
  if (audio.value) {
    audio.value.playbackRate = newSpeed
  }
})

// Methods
function setPosition() {
  if (audio.value) {
    audio.value.currentTime = parseInt(
      (audio.value.duration / 100) * percentage.value + '',
    )
  }
}

function fastForward() {
  if (audio.value) {
    audio.value.currentTime += 10
  }
}
function rewind() {
  if (audio.value) {
    audio.value.currentTime -= 10
  }
}

function stop() {
  if (audio.value) {
    audio.value.pause()
    paused.value = true
    playing.value = false
    audio.value.currentTime = 0
  }
}

function switchIsOnRepeat() {
  isOnRepeat.value = !isOnRepeat.value
}

function play() {
  if (playing.value || !audio.value) return
  audio.value.play().then(() => (playing.value = true))
  paused.value = false
}

function pause() {
  paused.value = !paused.value
  if (audio.value) {
    (paused.value ? audio.value.pause() : audio.value.play())
  }
}

function download() {
  if (audio.value) audio.value.pause()
  window.open(props.file as string, 'download')
}

function mute() {
  isMuted.value = !isMuted.value
  playerVolume.value = isMuted.value ? 0 : 0.5
  if (audio.value) audio.value.muted = isMuted.value
}

function updateVolume(volume: number) {
  playerVolume.value = volume
  if (audio.value) audio.value.volume = volume
}

function reload() {
  if (audio.value) audio.value.load()
}

function changePlaybackSpeed(speed: number) {
  playbackSpeed.value = speed
  if (audio.value) {
    audio.value.playbackRate = speed
  }
}

function _handleLoaded() {
  if (audio.value && audio.value.readyState >= 2) {
    if (audio.value.duration === Infinity) {
      audio.value.currentTime = 1e101
      audio.value.ontimeupdate = () => {
        audio.value!.ontimeupdate = () => {}
        audio.value!.currentTime = 0
        totalDuration.value = parseInt(String(audio.value!.duration))
        loaded.value = true
      }
    } else {
      totalDuration.value = parseInt(String(audio.value.duration))
      loaded.value = true
    }
    if (props.autoPlay && audio.value) audio.value.play()
  } else {
    throw new Error('Failed to load sound file')
  }
}

function _handlePlayingUI() {
  if (audio.value) {
    audio.value.volume = playerVolume.value
    percentage.value = (audio.value.currentTime / audio.value.duration) * 100
    currentTime.value = formatTime(audio.value.currentTime)
    playing.value = true
  }
}

function _handlePlayPause(e: Event) {
  if (!audio.value) return
  if (e.type === 'play' && firstPlay.value) {
    audio.value.currentTime = 0
    firstPlay.value = false
  }
  if (e.type === 'pause' && !paused.value && !playing.value) {
    currentTime.value = '00:00:00'
  }
}

function _handleEnded() {
  if (audio.value) {
    if (isOnRepeat.value) {
      audio.value.play()
    } else {
      paused.value = playing.value = false
    }
  }
}

function init() {
  if (audio.value) {
    audio.value.addEventListener('timeupdate', _handlePlayingUI)
    audio.value.addEventListener('loadeddata', _handleLoaded)
    audio.value.addEventListener('pause', _handlePlayPause)
    audio.value.addEventListener('play', _handlePlayPause)
    audio.value.addEventListener('ended', _handleEnded)
    // Set initial playback rate
    audio.value.playbackRate = playbackSpeed.value
  }
}

// Lifecycle hooks
onMounted(() => {
  // Assumes a template ref with id="player" exists in the template.
  audio.value = document.querySelector('#player') as HTMLAudioElement
  init()
})

onBeforeUnmount(() => {
  if (audio.value) {
    audio.value.removeEventListener('timeupdate', _handlePlayingUI)
    audio.value.removeEventListener('loadeddata', _handleLoaded)
    audio.value.removeEventListener('pause', _handlePlayPause)
    audio.value.removeEventListener('play', _handlePlayPause)
    audio.value.removeEventListener('ended', _handleEnded)
  }
})

defineExpose({
  play,
  pause,
  stop,
  mute,
  download,
  reload,
  switchIsOnRepeat,
  setPosition,
  changePlaybackSpeed,
})
</script>