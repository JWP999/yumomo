<script setup>
import { onMounted, ref } from 'vue';

const data = ref(null);
const fel = ref('');
const bilder = ['🍖', '🐟', '🍜', '🥭'];

// Läs in samma JSON-fil som React-versionen använder.
onMounted(async () => {
  try {
    const svar = await fetch(`${import.meta.env.BASE_URL}yumomo.json`);
    if (!svar.ok) throw new Error('Kunde inte hämta recepten.');
    data.value = await svar.json();
  } catch (error) {
    fel.value = error.message;
  }
});
</script>

<template>
  <p v-if="fel" class="meddelande">{{ fel }}</p>
  <p v-else-if="!data" class="meddelande">Laddar recept...</p>
  <template v-else>
    <header>
      <div class="sida"><h1>✿ {{ data.appnamn }}</h1><span>Vue</span></div>
    </header>
    <main class="sida">
      <div class="intro">
        <h2>Kantonesiska favoriter 🍜</h2>
        <p>{{ data.beskrivning }}</p>
      </div>
      <h2>Recept ({{ data.recept.length }})</h2>
      <div class="receptlista">
        <article v-for="(recept, index) in data.recept" :key="recept.id" class="receptkort">
          <div class="bild">{{ bilder[index % bilder.length] }}</div>
          <div class="innehall">
            <p class="kategori">{{ recept.kategori }} · Recept {{ recept.id }}</p>
            <h3>{{ recept.namn }}</h3>
            <p>{{ recept.tid_minuter }} minuter · {{ recept.portioner }} portioner · {{ recept.favorit ? 'Favorit ♥' : 'Inte favorit' }}</p>
            <p class="kalla">
              Källa: {{ recept.källa.plattform }} ·
              <a v-if="recept.källa.länk" :href="recept.källa.länk" target="_blank" rel="noreferrer">Visa recept</a>
              <span v-else>Ingen länk</span>
            </p>
            <div class="detaljer">
              <section>
                <h4>Ingredienser</h4>
                <ul>
                  <li v-for="(ingrediens, i) in recept.ingredienser" :key="i">
                    {{ ingrediens.namn }} – {{ ingrediens.mängd }} {{ ingrediens.enhet }}
                  </li>
                </ul>
              </section>
              <section>
                <h4>Gör så här</h4>
                <ol><li v-for="(steg, i) in recept.steg" :key="i">{{ steg }}</li></ol>
              </section>
            </div>
            <p class="tips"><strong>Momos tips:</strong> {{ recept.ai_tips }}</p>
          </div>
        </article>
      </div>
      <section class="momo">
        <h2>AI-kocken {{ data.ai_kock.namn }}</h2>
        <p>{{ data.ai_kock.funktion }}</p>
        <p>Röststöd planerat: {{ data.ai_kock.röststöd_planerat ? 'Ja' : 'Nej' }}</p>
        <small>AI-chatten är inte ansluten ännu.</small>
      </section>
    </main>
    <footer>Yumomo · Receptsamling</footer>
  </template>
</template>
