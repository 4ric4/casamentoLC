<script setup>
import ringsArt from '../../rings-art.png'

defineProps({ event: { type: Object, required: true } })
</script>

<template>
  <section id="inicio" class="hero section-wrap">
    <div class="eyebrow">SAVE THE DATE</div>
    <h1><span>{{ event.couple.firstName }}</span> <em>&</em> <span>{{ event.couple.secondName }}</span></h1>
    <p class="hero-subtitle">UM SIM PARA A VIDA INTEIRA</p>
    <div class="hero-art">
      <img class="rings-image" :src="ringsArt" alt="Alianças douradas e a data 06 de fevereiro de 2027" />
    </div>
    <div class="hero-actions">
      <!-- <a class="button button-dark" href="#rsvp">CONFIRMAR PRESENÇA</a>
      <a class="text-link" href="#cerimonia">VER LOCALIZAÇÃO <span>↓</span></a> -->
    </div>
  </section>
</template>
