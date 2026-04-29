<template>
  <ion-page>
    <ion-content class="ion-padding">
      <div class="min-h-screen flex flex-col items-center justify-center">
        <div class="text-center">
          <h1 class="text-4xl font-bold text-gray-800 mb-4">
            WhatsApp Bot Dashboard
          </h1>
          <p class="text-gray-600 mb-8">
            Frontend is successfully set up!
          </p>
          <ion-button router-link="/choose" expand="block" size="large">
            Get Started
          </ion-button>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonButton } from "@ionic/vue";
</script>
