<template>
  <v-expansion-panel>
    <v-expansion-panel-title>
      <v-row no-gutters>
        <div style="align-self: center">
          <v-avatar
            :color="statusDesign.color"
            :size="50"
          >
            <v-icon
              :size="35"
              :icon="statusDesign.iconPath"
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
          v-for="(zaehlung, index) in zaehlungen"
          :key="index"
          @click="openZaehlung(zaehlung)"
        >
          <v-list-item-title> {{ getItemTitle(zaehlung) }} </v-list-item-title>
          <v-list-item-subtitle>
            {{ getItemSubtitle(zaehlung) }}
          </v-list-item-subtitle>
        </v-list-item>
      </v-list>
    </v-expansion-panel-text>
  </v-expansion-panel>
</template>

<script setup lang="ts">
import type OpenZaehlung from "@/types/zaehlung/OpenZaehlung";

import { useRouter } from "vue-router";

import IconOptions from "@/components/icons/IconOptions";
import { useStadtbezirkStore } from "@/store/StadtbezirkStore";
import { zaehlartText } from "@/types/enum/Zaehlart";
import { useDateUtils } from "@/util/DateUtils";

interface Props {
  header: string;
  statusDesign: IconOptions;
  zaehlungen: Array<OpenZaehlung>;
}

defineProps<Props>();

const router = useRouter();
const dateUtils = useDateUtils();
const stadtbezirkStore = useStadtbezirkStore();

function getItemTitle(zaehlung: OpenZaehlung) {
  console.log("getItemTitle");
  let title = `Zählung vom ${dateUtils.getShortVersionOfDate(zaehlung.datum)} an Zählstelle ${zaehlung.zaehlstellenNummer}`;
  const stadtbezirkName = stadtbezirkStore.getStadtbezirkName(
    zaehlung.stadtbezirkNummer
  );
  if (stadtbezirkName) {
    title += ` in ${stadtbezirkName}`;
  }
  return title;
}

function getItemSubtitle(zaehlung: OpenZaehlung) {
  return `Projektnummer: ${zaehlung.projektNummer}, Projektname: ${
    zaehlung.projektName
  }, Zählart: ${zaehlartText.get(zaehlung.zaehlart)}`;
}

function openZaehlung(zaehlung: OpenZaehlung): void {
  router.push(`/zaehlstelle/${zaehlung.zaehlstellenId}/${zaehlung.id}`);
}
</script>
