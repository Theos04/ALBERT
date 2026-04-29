<template>
  <ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
        </ion-buttons>
        <ion-title>Choose Bot</ion-title>
      </ion-toolbar>
    </ion-header>
    
    <ion-content class="ion-padding">
      <div class="max-w-md mx-auto">
        <h2 class="text-2xl font-bold text-center mb-8">Select Bot Type</h2>
        
        <div class="space-y-6">
          <!-- AI Bot Card -->
          <div class="card border-2 border-primary-200 rounded-xl p-6 hover:border-primary-500 transition-colors">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
                <span class="text-2xl"></span>
              </div>
              <div>
                <h3 class="text-xl font-semibold">AI Bot</h3>
                <p class="text-gray-600 mt-2">Smart AI-powered WhatsApp bot with natural language processing</p>
                <ion-button router-link="/dashboard/ai" expand="block" class="mt-4">
                  Launch AI Bot
                </ion-button>
              </div>
            </div>
          </div>

          <!-- Bulky Bot Card -->
          <div class="card border-2 border-whatsapp-light rounded-xl p-6 hover:border-whatsapp-green transition-colors">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 rounded-full bg-whatsapp-light/20 flex items-center justify-center">
                <span class="text-2xl"></span>
              </div>
              <div>
                <h3 class="text-xl font-semibold">Bulky Bot</h3>
                <p class="text-gray-600 mt-2">Bulk messaging and automation for large-scale WhatsApp campaigns</p>
                <ion-button router-link="/dashboard/bulky" expand="block" color="success" class="mt-4">
                  Launch Bulky Bot
                </ion-button>
              </div>
            </div>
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
  IonButton,
  IonBackButton,
  IonButtons 
} from "@ionic/vue";
</script>
