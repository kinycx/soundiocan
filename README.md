# Soundiocan

A reusable Vuetify audio player component for Vue 3. This component provides a modern and customizable audio player with Vuetify styling.

## Installation

Install the package via npm:

```bash
npm install soundiocan
```

Ensure you have Vuetify installed and configured in your project:

```bash
npm install vuetify
```

## Usage

### Basic Example

The `Soundiocan` component can be used in your Vue 3 components. Below is a basic example of how to use it:

```vue
<template>
  <Soundiocan
    :file="file"
    color="secondary"
    ref="player" // Reference to the player
    elevation="24"
  />
</template>

<script setup lang="ts">
import Soundiocan from "soundiocan";
import { ref } from "vue";

const player = ref(Soundiocan); // Reference to the Soundiocan component

const file = ref("/path/to/audio/file/or/url.mp3");

player.value.play();

</script>
```

## Props

| Prop Name         | Type                          | Default                  | Description                                                                 |
|--------------------|-------------------------------|--------------------------|-----------------------------------------------------------------------------|
| `slider`          | `Boolean`                     | `false`                  | Whether to use a slider for the progress bar.                              |
| `image`           | `String`                      | `null`                   | URL of the cover image for the audio.                                      |
| `title`           | `String`                      | `"No current playing..."`| Title of the audio track.                                                  |
| `subtitle`        | `String`                      | `null`                   | Subtitle or artist name for the audio track.                               |
| `file`            | `String`                      | `null`                   | URL of the audio file to play.                                             |
| `autoPlay`        | `Boolean`                     | `false`                  | Whether the audio should start playing automatically.                      |
| `ended`           | `Function` (`(event) => void`)| `() => {}`               | Callback function triggered when the audio ends.                           |
| `canPlay`         | `Function` (`(event) => void`)| `() => {}`               | Callback function triggered when the audio is ready to play.               |
| `color`           | `String`                      | `null`                   | Color of the progress bar and controls.                                    |
| `volumeMuteIcon`  | `String`                      | `"mdi-volume-mute"`      | Icon for the mute button.                                                  |
| `volumeHighIcon`  | `String`                      | `"mdi-volume-high"`      | Icon for the volume button.                                                |
| `playIcon`        | `String`                      | `"mdi-play"`             | Icon for the play button.                                                  |
| `pauseIcon`       | `String`                      | `"mdi-pause"`            | Icon for the pause button.                                                 |
| `stopIcon`        | `String`                      | `"mdi-stop"`             | Icon for the stop button.                                                  |

## Methods

| Method Name   | Description                                      |
|---------------|--------------------------------------------------|
| `play()`      | Starts or resumes audio playback.                |
| `pause()`     | Pauses the audio playback.                       |
| `stop()`      | Stops the audio playback and resets the position.|
| `setPosition()`| Sets the audio playback position based on the slider.|
| `fastForward()`| Fast forwards the audio by 10 seconds.          |
| `rewind()`    | Rewinds the audio by 10 seconds.                 |
| `switchIsOnRepeat()`| Toggles the repeat mode for the audio.      |
| `mute()`      | Toggles the mute state of the audio.             |
| `download()`  | Initiates a download of the audio file.          |
| `reload()`    | Reloads the audio file.                          |


## Events

| Event Name  | Description                                      |
|-------------|--------------------------------------------------|
| `ended`     | Triggered when the audio playback ends.          |
| `canPlay`   | Triggered when the audio is ready to play.       |

## Slots

| Slot Name   | Description                                      |
|-------------|--------------------------------------------------|
| `prepend`   | Slot for adding custom content before the slider.|
