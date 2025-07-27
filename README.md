# 🎵 Soundiocan

A modern, feature-rich, and fully responsive Vuetify audio player component for Vue 3. Built with TypeScript and designed for exceptional user experience across all devices.

## ✨ Features

- 🎨 **Modern Design** - Sleek card-based layout with glass morphism effects
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🎛️ **Playback Speed Control** - Adjustable speed from 0.25x to 2x
- 🔊 **Volume Control** - Dedicated volume slider with mute functionality
- ⏩ **Media Controls** - Play/pause, fast forward/rewind (10s jumps)
- 📊 **Interactive Progress Bar** - Clickable progress bar or slider
- 🖼️ **Album Art** - Dynamic album artwork with placeholder fallback
- 🎯 **Status Indicators** - Real-time playback status and current speed
- ✨ **Smooth Animations** - Elegant transitions and hover effects
- 🌈 **Customizable** - Configurable colors, icons, and background
- 📏 **Compact Mobile Layout** - Optimized button sizes and layout for mobile devices
- 🎭 **Backdrop Effects** - Blur and transparency effects for modern aesthetics

## 🚀 Installation

Install the package via npm:

```bash
npm install soundiocan
```

Ensure you have Vuetify 3 and Vue 3 installed:

```bash
npm install vue@^3.0.0 vuetify@^3.0.0
```

## 📖 Usage

### Basic Example

```vue
<template>
  <Soundiocan
    :file="audioFile"
    title="My Audio Track"
    subtitle="Artist Name"
    :image="coverImage"
    color="primary"
    :show-speed-control="true"
    ref="player"
  />
</template>

<script setup lang="ts">
import Soundiocan from "soundiocan";
import { ref } from "vue";

const player = ref();
const audioFile = ref("/path/to/audio/file.mp3");
const coverImage = ref("/path/to/cover/image.jpg");

// Control playback programmatically
const playAudio = () => player.value?.play();
const pauseAudio = () => player.value?.pause();
const changeSpeed = (speed: number) => player.value?.changePlaybackSpeed(speed);
</script>
```

### Advanced Example

```vue
<template>
  <div>
    <!-- Full-featured player -->
    <Soundiocan
      :file="currentTrack.file"
      :title="currentTrack.title"
      :subtitle="currentTrack.artist"
      :image="currentTrack.cover"
      color="secondary"
      background-color="#1a1a1a"
      :auto-play="false"
      :show-speed-control="true"
      :slider="true"
      @ended="onTrackEnded"
      @can-play="onTrackReady"
      ref="audioPlayer"
    />
    
    <!-- Control buttons -->
    <v-btn @click="previousTrack">Previous</v-btn>
    <v-btn @click="nextTrack">Next</v-btn>
  </div>
</template>

<script setup lang="ts">
import Soundiocan from "soundiocan";
import { ref, reactive } from "vue";

const audioPlayer = ref();
const currentTrackIndex = ref(0);

const playlist = reactive([
  {
    title: "Track 1",
    artist: "Artist 1",
    file: "/audio/track1.mp3",
    cover: "/images/cover1.jpg"
  },
  // ... more tracks
]);

const currentTrack = computed(() => playlist[currentTrackIndex.value]);

const onTrackEnded = () => {
  nextTrack();
};

const onTrackReady = () => {
  console.log("Track is ready to play");
};

const nextTrack = () => {
  if (currentTrackIndex.value < playlist.length - 1) {
    currentTrackIndex.value++;
  }
};

const previousTrack = () => {
  if (currentTrackIndex.value > 0) {
    currentTrackIndex.value--;
  }
};
</script>
```

## 🔧 Props

| Prop Name | Type | Default | Description |
|-----------|------|---------|-------------|
| `slider` | `Boolean` | `false` | Use slider instead of progress bar for seek control |
| `image` | `String` | `null` | URL of the album cover image |
| `title` | `String` | `"No current playing..."` | Track title to display |
| `subtitle` | `String` | `undefined` | Artist name or subtitle to display |
| `file` | `String` | `null` | Audio file URL (mp3, wav, etc.) |
| `autoPlay` | `Boolean` | `false` | Auto-start playback when loaded |
| `color` | `String` | `null` | Primary color for controls and progress |
| `backgroundColor` | `String` | `"#212121"` | Background color of the player |
| `showSpeedControl` | `Boolean` | `true` | Show/hide playback speed control |
| `playIcon` | `String` | `"mdi-play"` | MDI icon for play button |
| `pauseIcon` | `String` | `"mdi-pause"` | MDI icon for pause button |
| `stopIcon` | `String` | `"mdi-stop"` | MDI icon for stop button |
| `volumeHighIcon` | `String` | `"mdi-volume-high"` | MDI icon for volume button |
| `volumeMuteIcon` | `String` | `"mdi-volume-mute"` | MDI icon for mute button |

## 📞 Methods

Access these methods via template ref:

| Method | Parameters | Description |
|--------|------------|-------------|
| `play()` | - | Start or resume audio playback |
| `pause()` | - | Pause audio playback |
| `stop()` | - | Stop playback and reset to beginning |
| `mute()` | - | Toggle mute state |
| `reload()` | - | Reload the audio file |
| `download()` | - | Open audio file in new tab for download |
| `setPosition()` | - | Update playback position (used internally) |
| `fastForward()` | - | Skip forward 10 seconds |
| `rewind()` | - | Skip backward 10 seconds |
| `changePlaybackSpeed(speed)` | `number` | Set playback speed (0.25 - 2.0) |
| `switchIsOnRepeat()` | - | Toggle repeat mode |

## 🎯 Events

| Event | Payload | Description |
|-------|---------|-------------|
| `ended` | `Event` | Fired when audio playback ends |
| `canPlay` | `Event` | Fired when audio is ready to play |

## 🎨 Customization

### Color Themes

```vue
<!-- Primary theme -->
<Soundiocan color="primary" background-color="#1a1a1a" />

<!-- Custom colors -->
<Soundiocan color="#ff6b35" background-color="#2d2d2d" />

<!-- Light theme -->
<Soundiocan color="secondary" background-color="#f5f5f5" />
```

### Custom Icons

```vue
<Soundiocan
  play-icon="mdi-play-circle"
  pause-icon="mdi-pause-circle"
  volume-high-icon="mdi-volume-source"
  volume-mute-icon="mdi-volume-off"
/>
```

## 📱 Responsive Design

The component automatically adapts to different screen sizes:

- **Desktop**: Full layout with volume controls
- **Tablet**: Optimized spacing and control sizes  
- **Mobile**: Compact layout with smaller buttons and hidden volume slider

## 🎛️ Playback Speed Control

Control playback speed programmatically or via the UI:

```vue
<template>
  <Soundiocan 
    ref="player" 
    :show-speed-control="true"
  />
</template>

<script setup>
const player = ref();

// Set speed programmatically
player.value?.changePlaybackSpeed(1.5); // 1.5x speed
</script>
```

Available speeds: 0.25x, 0.5x, 0.75x, 1x, 1.25x, 1.5x, 1.75x, 2x

## 🛠️ Development

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd soundiocan

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint
```

### Demo

The project includes a comprehensive demo showcasing all features:

```bash
npm run dev
```

Visit `http://localhost:5173` to see the demo with multiple player configurations.

## 🔧 Technical Details

- **Framework**: Vue 3 with Composition API
- **UI Library**: Vuetify 3
- **Language**: TypeScript
- **Build Tool**: Vite
- **Audio**: HTML5 Audio API
- **Responsive**: CSS Grid and Flexbox
- **Icons**: Material Design Icons

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Vue 3](https://vuejs.org/)
- UI components by [Vuetify](https://vuetifyjs.com/)
- Icons from [Material Design Icons](https://materialdesignicons.com/)

---

**Made with ❤️ for the Vue.js community**
