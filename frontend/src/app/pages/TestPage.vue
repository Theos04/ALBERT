<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-title>Test Page</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <div class="space-y-4">
        <h1 class="text-2xl font-bold">Everything is working!</h1>
        <p class="text-gray-600">Your frontend setup is complete.</p>
        
        <div class="mt-8">
          <h2 class="text-xl font-semibold mb-4">Test Components:</h2>
          <div class="space-y-4">
            <ion-button expand="block">Default Button</ion-button>
            <ion-button expand="block" color="primary">Primary Button</ion-button>
            <ion-button expand="block" color="success">Success Button</ion-button>
            <ion-button expand="block" color="danger">Danger Button</ion-button>
          </div>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { 
  IonPage, 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButton 
} from "@ionic/vue";
</script>
