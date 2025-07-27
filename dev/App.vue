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
              <v-card-title>Basic Player</v-card-title>
              <v-card-text>
                <Soundiocan
                  :file="audioFile1"
                  :image="albumArt1"
                  title="Sample Audio Track"
                  subtitle="Demo Artist"
                  color="primary"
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
                <h3>Features</h3>
                <ul>
                  <li>Play/Pause controls</li>
                  <li>Volume control</li>
                  <li>Progress bar (clickable)</li>
                  <li>Fast forward/Rewind (10s)</li>
                  <li>Time display</li>
                  <li>Album art display</li>
                  <li>Mobile responsive</li>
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