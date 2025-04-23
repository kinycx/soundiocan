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

Import and register the component in your Vue application:

```javascript
import { createApp } from "vue";
import { createVuetify } from "vuetify";
import "vuetify/styles";
import Soundiocan from "soundiocan";

const app = createApp(App);
const vuetify = createVuetify();

app.use(vuetify);
app.component("Soundiocan", Soundiocan);
app.mount("#app");
```

Then, use the component in your template:

```vue
<template>
  <Soundiocan
    :file="'/path/to/audio/file.mp3'"
    :image="'/path/to/cover/image.jpg'"
    :title="'Song Title'"
    :subtitle="'Artist Name'"
    :autoPlay="true"
    :slider="true"
    :color="'blue'"
  />
</template>
```

## Props

| Prop Name         | Type                          | Default                  | Description                                                                 |
|--------------------|-------------------------------|--------------------------|-----------------------------------------------------------------------------|
| `slider`          | `Boolean`                     | `false`                  | Whether to use a slider for the progress bar.                              |
| `image`           | `String`                      | `null`                   | URL of the cover image for the audio.                                      |
| `title`           | `String`                      | `"No current playing..."`| Title of the audio track.                                                  |
| `subtitle`        | `String`                      | `null`                   | Subtitle or artist name for the audio track.                               |
| `flat`            | `Boolean`                     | `false`                  | Whether the component should have a flat design.                           |
| `file`            | `String`                      | `null`                   | URL of the audio file to play.                                             |
| `autoPlay`        | `Boolean`                     | `false`                  | Whether the audio should start playing automatically.                      |
| `ended`           | `Function` (`(event) => void`)| `() => {}`               | Callback function triggered when the audio ends.                           |
| `canPlay`         | `Function` (`(event) => void`)| `() => {}`               | Callback function triggered when the audio is ready to play.               |
| `minimal`         | `Boolean`                     | `false`                  | Whether to show a minimal version of the player.                           |
| `color`           | `String`                      | `null`                   | Color of the progress bar and controls.                                    |
| `volumeMuteIcon`  | `String`                      | `"mdi-volume-mute"`      | Icon for the mute button.                                                  |
| `volumeHighIcon`  | `String`                      | `"mdi-volume-high"`      | Icon for the volume button.                                                |
| `playIcon`        | `String`                      | `"mdi-play"`             | Icon for the play button.                                                  |
| `pauseIcon`       | `String`                      | `"mdi-pause"`            | Icon for the pause button.                                                 |
| `stopIcon`        | `String`                      | `"mdi-stop"`             | Icon for the stop button.                                                  |
| `refreshIcon`     | `String`                      | `"mdi-refresh"`          | Icon for the refresh button.                                               |
| `downloadIcon`    | `String`                      | `"mdi-download"`         | Icon for the download button.                                              |

## Events

| Event Name  | Description                                      |
|-------------|--------------------------------------------------|
| `ended`     | Triggered when the audio playback ends.          |
| `canPlay`   | Triggered when the audio is ready to play.       |

## Slots

| Slot Name   | Description                                      |
|-------------|--------------------------------------------------|
| `prepend`   | Slot for adding custom content before the slider.|

## License

This project is licensed under the MIT License.
```

### Notes:
- Replace `/path/to/audio/file.mp3` and `/path/to/cover/image.jpg` with actual paths in your usage example.
- Add more details or examples if needed, depending on your audience.