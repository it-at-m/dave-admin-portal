<template>
  <v-sheet
    width="100%"
    :min-height="height"
    :max-height="height"
    class="overflow-y-auto"
  >
    <v-card elevation="0">
      <v-card-text>
        <v-row dense>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              caption="ID Messstelle"
              :text="messstelle.mstId"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="messstelle.name"
              caption="Bezeichnung"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="messstelle.detektierteVerkehrsart"
              caption="Detektierte Fahrzeuge"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="stadtbezirk"
              caption="Stadtbezirk"
              :disabled="isEmpty(stadtbezirkStore.getStadtbezirke)"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="aufbaudatum"
              caption="Aufbau"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="abbaudatum"
              caption="Abbau"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="messstelleStatusText.get(messstelle.status)"
              caption="Status"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="messstelle.hersteller"
              caption="Hersteller"
            />
          </v-col>
          <v-col
            cols="12"
            md="4"
          >
            <lhm-text-field
              :text="fahrzeugklasse"
              caption="Fahrzeugklasse"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="12"
          >
            <v-checkbox
              v-model="messstelle.sichtbarDatenportal"
              color="quaternary"
              hide-details
              class="mb-5"
              :disabled="disabled"
            >
              <template #label>
                <v-icon
                  class="mr-1"
                  color="red darken-1"
                >
                  mdi-alert-outline
                </v-icon>
                <div>Sichtbarkeitsstatus Datenportal<br /></div>
              </template>
            </v-checkbox>
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="12"
          >
            <v-textarea
              v-model="messstelle.standort"
              label="Standort MS"
              :disabled="disabled"
              variant="outlined"
              density="compact"
              :rules="[validationUtils.pflichtfeld]"
              rows="3"
              row-height="10"
              counter="60"
              maxlength="60"
              auto-grow
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="12"
          >
            <v-textarea
              v-model="messstelle.bemerkung"
              label="Bemerkung"
              variant="outlined"
              disabled
              auto-grow
              density="compact"
              rows="3"
              row-height="10"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="12"
          >
            <v-combobox
              v-model="messstelle.customSuchwoerter"
              v-model:search-input="newSuchwort"
              multiple
              label="Suchwörter"
              variant="outlined"
              density="compact"
              chips
              closable-chips
              :disabled="disabled"
              class="tag-input"
              append-icon="mdi-plus"
              @click:append="addSuchwortToList"
              @keyup.enter="addSuchwortToList"
              @blur="addSuchwortToList"
            />
          </v-col>
        </v-row>
        <v-row dense>
          <v-col
            cols="12"
            md="12"
          >
            <v-textarea
              v-model="messstelle.kommentar"
              label="Kommentar"
              :disabled="disabled"
              variant="outlined"
              density="compact"
              rows="3"
              row-height="10"
              counter="255"
              maxlength="255"
              auto-grow
            />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-sheet>
</template>

<script setup lang="ts">
import type MessstelleEdit from "@/types/messstelle/MessstelleEdit";

import { isEmpty, isNil } from "lodash";
import { computed, ref } from "vue";

import LhmTextField from "@/components/common/LhmTextField.vue";
import { FahrzeugklasseToBeschreibung } from "@/domain/enums/FahrzeugklasseText";
import { useStadtbezirkStore } from "@/store/StadtbezirkStore";
import { messstelleStatusText } from "@/types/enum/MessstelleStatusText";
import { useDateUtils } from "@/util/DateUtils";
import { useValidationUtils } from "@/util/ValidationUtils";

const validationUtils = useValidationUtils();
const dateUtils = useDateUtils();
const stadtbezirkStore = useStadtbezirkStore();

const newSuchwort = ref("");

interface Props {
  height: string;
  disabled: boolean;
}

defineProps<Props>();
const messstelle = defineModel<MessstelleEdit>({
  required: true,
});

const stadtbezirk = computed(() => {
  const stadtbezirkName = stadtbezirkStore.getStadtbezirkName(
    messstelle.value.stadtbezirkNummer
  );
  if (!messstelle.value.stadtbezirkNummer) {
    return "Keine Angabe";
  }
  let label = messstelle.value.stadtbezirkNummer.toString();
  if (stadtbezirkName) {
    label += ` - ${stadtbezirkName}`;
  }
  return label;
});

const fahrzeugklasse = computed(() => {
  const fahrzeugklasse = messstelle.value.fahrzeugklasse;
  return isNil(fahrzeugklasse)
    ? "Keine Fahrzeugklasse vorhanden"
    : FahrzeugklasseToBeschreibung.get(fahrzeugklasse);
});

const aufbaudatum = computed(() => {
  return dateUtils.formatDate(messstelle.value.realisierungsdatum);
});

const abbaudatum = computed(() => {
  return dateUtils.formatDate(messstelle.value.abbaudatum);
});

function addSuchwortToList(): void {
  if (isNil(messstelle.value.customSuchwoerter)) {
    messstelle.value.customSuchwoerter = [];
  }

  if (isNil(newSuchwort.value) || isEmpty(newSuchwort.value.trim())) {
    return;
  }

  if (!messstelle.value.customSuchwoerter.includes(newSuchwort.value)) {
    messstelle.value.customSuchwoerter.push(...newSuchwort.value.split(","));
  }
  newSuchwort.value = "";
}
</script>
