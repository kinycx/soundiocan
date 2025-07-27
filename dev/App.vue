<template>
  <v-app>
    <v-main>
      <v-container fluid>
        <v-row>
          <v-col cols="12">
            <h1 class="text-h4 mb-4">
              Soundiocan Audio Player Demo
            </h1>
            
            <v-card class="mb-4">
              <v-card-title>Enhanced Player - Dark Theme</v-card-title>
              <v-card-text>
                <Soundiocan
                  :file="audioFile1"
                  :image="albumArt1"
                  title="Enhanced Audio Player"
                  subtitle="Dark Theme Demo with Speed Control"
                  color="primary"
                  background-color="#1a1a1a"
                  :show-speed-control="true"
                />
              </v-card-text>
            </v-card>

            <v-card class="mb-4">
              <v-card-title>Player with Slider - Purple Theme</v-card-title>
              <v-card-text>
                <Soundiocan
                  :file="audioFile2"
                  :image="albumArt2"
                  title="Slider Progress Track"
                  subtitle="Purple Theme with Speed Control"
                  color="purple"
                  background-color="#2d1b3d"
                  :slider="true"
                  :show-speed-control="true"
                />
              </v-card-text>
            </v-card>

            <v-card class="mb-4">
              <v-card-title>Green Theme Player</v-card-title>
              <v-card-text>
                <Soundiocan
                  :file="audioFile3"
                  :image="albumArt3"
                  title="Nature Sounds Collection"
                  subtitle="No Speed Control Example"
                  color="green"
                  background-color="#1b2f1b"
                  :auto-play="false"
                  :show-speed-control="false"
                />
              </v-card-text>
            </v-card>

            <v-divider class="my-4" />
            
            <v-row>
              <v-col
                cols="12"
                md="6"
              >
                <h3>Sample Audio Files</h3>
                <p>This demo uses sample audio files from the web. You can replace these URLs with your own audio files.</p>
                <ul>
                  <li>MP3 support</li>
                  <li>WAV support</li>
                  <li>OGG support</li>
                  <li>Any HTML5 audio compatible format</li>
                </ul>
              </v-col>
              <v-col
                cols="12"
                md="6"
              >
                <h3>Enhanced Features</h3>
                <ul>
                  <li>🎵 Modern card-based layout</li>
                  <li>▶️ Enhanced play/pause controls with elevation</li>
                  <li>🔊 Improved volume control in dedicated card</li>
                  <li>📊 Clickable progress bar with hover effects</li>
                  <li>⏩ Fast forward/Rewind (10s jumps)</li>
                  <li>🕐 Monospace time display with chip styling</li>
                  <li>🖼️ Album art with placeholder and hover effects</li>
                  <li>📱 Fully responsive design</li>
                  <li>🎨 Customizable colors and background</li>
                  <li>✨ Smooth animations and transitions</li>
                  <li>🌟 Status indicators for playback state</li>
                  <li>🎭 Backdrop blur and glass morphism effects</li>
                  <li>⚡ Playback speed control (0.25x - 2x)</li>
                  <li>🎛️ Optional speed control toggle</li>
                </ul>
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import Soundiocan from '../src/Soundiocan.vue'

// Sample audio files (you can replace these with your own)
const audioFile1 = ref('https://file-examples.com/storage/fe2ae8fbf56883b019a7d6a/2017/11/file_example_MP3_700KB.mp3')

// Sample album art
const albumArt1 = ref('https://tinyjpg.com/images/social/website.jpg')

</script>