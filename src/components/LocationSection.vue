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
        <div class="location-icon" aria-hidden="true">
          <svg v-if="index === 0" viewBox="0 0 32 32" fill="none">
            <path d="M16 4v5M13.5 6.5h5M5 14l11-7 11 7v13H5V14Z" />
            <path d="M12 27v-8a4 4 0 0 1 8 0v8M8.5 15h.01M23.5 15h.01" />
          </svg>
          <svg v-else viewBox="0 0 32 32" fill="none">
            <path d="M7 6h18l-1 4a8 8 0 0 1-16 0L7 6Z" />
            <path d="M16 18v8M11 27h10M8 8h16" />
          </svg>
        </div>
        <div class="eyebrow">{{ location.title }}</div>
        <h3>{{ location.name }}</h3>
        <p class="location-date">{{ shortDate }}<template v-if="index === 0"> · às 20h</template></p>
        <p class="location-address">{{ location.address }}</p>
        <a class="button button-outline" :href="location.mapsUrl" target="_blank" rel="noopener noreferrer">ABRIR NO GOOGLE MAPS <span>↗</span></a>
      </article>
    </div>
  </section>
</template>
