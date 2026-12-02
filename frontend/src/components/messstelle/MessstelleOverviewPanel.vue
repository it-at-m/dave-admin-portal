<template>
  <v-expansion-panel>
    <v-expansion-panel-title>
      <v-row no-gutters>
        <div style="align-self: center">
          <v-avatar
            :color="color"
            :size="50"
          >
            <v-icon
              :size="35"
              :icon="icon"
            />
          </v-avatar>
        </div>
        <div
          style="align-self: center"
          class="pl-4"
        >
          <h2 style="font-weight: normal">{{ header }}</h2>
        </div>
        <v-spacer />
      </v-row>
    </v-expansion-panel-title>
    <v-expansion-panel-text class="mt-1">
      <v-list>
        <v-list-item
          v-for="(messstelle, index) in messstellen"
          :key="index"
          @click="openMessstelle(messstelle)"
        >
          <v-list-item-title>
            {{ getItemTitle(messstelle) }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-expansion-panel-text>
  </v-expansion-panel>
</template>

<script setup lang="ts">
import type { MessstelleOverviewDTO } from "@/api/client";

import { useRouter } from "vue-router";

import { useStadtbezirkStore } from "@/store/StadtbezirkStore";

interface Props {
  header: string;
  icon: string;
  color: string;
  messstellen: Array<MessstelleOverviewDTO>;
}

defineProps<Props>();
const router = useRouter();

const stadtbezirkStore = useStadtbezirkStore();

function getItemTitle(messstelle: MessstelleOverviewDTO): string {
  let title = `${messstelle.mstId}, ${messstelle.name}`;
  if (messstelle.stadtbezirkNummer) {
    title += `, Stadtbezirk ${messstelle.stadtbezirkNummer}`;
  }
  const stadtbezirkName = stadtbezirkStore.getStadtbezirkName(
    messstelle.stadtbezirkNummer
  );
  if (stadtbezirkName) {
    title += `, ${stadtbezirkName}`;
  }
  return title;
}

function openMessstelle(messstelle: MessstelleOverviewDTO): void {
  router.push(`/messstelle/${messstelle.id}`);
}
</script>
