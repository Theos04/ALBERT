<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div class="min-h-screen flex flex-col items-center justify-center">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-800 mb-4">404</h1>
          <p class="text-gray-600 mb-8">Page not found</p>
          <ion-button router-link="/" expand="block">
            Go Home
          </ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton } from "@ionic/vue";
</script>
