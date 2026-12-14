<script setup>
defineProps({ locations: { type: Array, required: true }, shortDate: { type: String, required: true } })
</script>

<template>
  <section id="cerimonia" class="locations section-wrap section-pad">
    <div class="eyebrow">ONDE & QUANDO</div>
    <h2>O Grande Dia</h2>
    <p class="section-intro">Preparamos cada detalhe para receber você com muito carinho. Esperamos por você!</p>
    <div class="location-grid">
      <article v-for="(location, index) in locations" :key="location.title" class="location-card">
        <div class="location-number">0{{ index + 1 }}</div>
        <div class="location-icon" aria-hidden="true">{{ index === 0 ? '✦' : '❋' }}</div>
        <div class="eyebrow">{{ location.title }}</div>
        <h3>{{ location.name }}</h3>
        <p class="location-date">{{ shortDate }}<template v-if="index === 0"> · às 20h</template></p>
        <p class="location-address">{{ location.address }}</p>
        <a class="button button-outline" :href="location.mapsUrl" target="_blank" rel="noopener noreferrer">ABRIR NO GOOGLE MAPS <span>↗</span></a>
      </article>
    </div>
  </section>
</template>
