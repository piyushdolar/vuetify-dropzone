<script setup lang="ts">
import { ref } from 'vue'
import Dropzone from './components/Dropzone.vue'

const file = ref<File | null>(null)
const year = new Date().getFullYear()
</script>

<template>
  <v-app>
    <v-app-bar>
      <v-app-bar-title>Vuetify Dropzone</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container class="py-8">
        <v-row justify="center" align="center">
          <v-col cols="12" sm="8" md="6">
            <v-card>
              <v-card-title class="text-h5">
                Welcome to the Vuetify Dropzone
              </v-card-title>
              <v-card-subtitle>
                Drag-and-drop file selection built with Vuetify.
              </v-card-subtitle>
              <v-card-text>
                <Dropzone v-model="file" />
                <div>Props usage details:</div>
                <div><code>v-model:</code> stores the selected file.</div>
                <div>
                  <code>size:</code> sets the maximum upload size; the default is
                  5MB.
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <v-footer app>Vuetify Dropzone&nbsp;&copy; {{ year }}</v-footer>
  </v-app>
</template>
