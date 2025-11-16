<script setup>
import { useInspectionStore } from '../stores/inspectionStore'
const props = defineProps({ ins: Object })
const store = useInspectionStore()

function save() {
  store.updateInspection(props.ins.id, { installaties: props.ins.installaties })
}
</script>

<template>
  <section class="space-y-3">
    <h2 class="font-semibold rec-text">Technische installaties</h2>

    <label for="installaties-locatie" class="block">
      <span>Locatie</span>
    </label>
    <input
      id="installaties-locatie"
      v-model="ins.installaties.locatie"
      class="w-full border border-rec-teal rounded px-2 py-1"
    />

    <label for="installaties-soort" class="block">
      <span>Soort installatie</span>
    </label>
    <input
      id="installaties-soort"
      v-model="ins.installaties.soort"
      class="w-full border border-rec-teal rounded px-2 py-1"
    />

    <label for="installaties-storingen" class="block">
      <span>Gemelde storingen</span>
    </label>
    <textarea
      id="installaties-storingen"
      v-model="ins.installaties.storingen"
      class="w-full border border-rec-teal rounded px-2 py-1"
    ></textarea>

    <label for="installaties-url" class="block">
      <span>Testprocedure URL</span>
    </label>
    <input
      id="installaties-url"
      v-model="ins.installaties.testprocedureUrl"
      class="w-full border border-rec-teal rounded px-2 py-1"
    />

    <div class="flex gap-4">
      <label for="installaties-goed" class="flex items-center gap-1">
        <input
          id="installaties-goed"
          type="radio"
          :value="true"
          v-model="ins.installaties.goedgekeurd"
          class="border-rec-teal"
        />
        Goedgekeurd
      </label>
      <label for="installaties-af" class="flex items-center gap-1">
        <input
          id="installaties-af"
          type="radio"
          :value="false"
          v-model="ins.installaties.goedgekeurd"
          class="border-rec-teal"
        />
        Afgekeurd
      </label>
    </div>

    <label for="installaties-opmerkingen" class="block">
      <span>Opmerkingen</span>
    </label>
    <textarea
      id="installaties-opmerkingen"
      v-model="ins.installaties.opmerkingen"
      class="w-full border border-rec-teal rounded px-2 py-1"
    ></textarea>

    <button class="rec-btn px-4 py-2 rounded" @click="save">
      Opslaan
    </button>
  </section>
</template>
