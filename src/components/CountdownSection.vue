<script setup>
import { onMounted, onUnmounted, reactive } from 'vue'
import { Countdown } from '../domain/WeddingEvent.js'

const props = defineProps({ date: { type: Date, required: true }, dateLabel: { type: String, required: true } })
const counter = new Countdown(props.date)
const timer = reactive(counter.getParts())
let intervalId

onMounted(() => { intervalId = window.setInterval(() => Object.assign(timer, counter.getParts()), 1000) })
onUnmounted(() => window.clearInterval(intervalId))
</script>

<template>
  <section class="countdown-section section-pad">
    <div class="section-wrap">
      <div class="eyebrow">FALTA POUCO PARA O GRANDE DIA</div>
      <h2>Contagem Regressiva</h2>
      <p class="countdown-date">{{ dateLabel }} · às 20h</p>
      <div class="countdown-grid" aria-label="Contagem regressiva">
        <div><strong>{{ timer.days }}</strong><span>DIAS</span></div><i>:</i>
        <div><strong>{{ String(timer.hours).padStart(2, '0') }}</strong><span>HORAS</span></div><i>:</i>
        <div><strong>{{ String(timer.minutes).padStart(2, '0') }}</strong><span>MINUTOS</span></div><i>:</i>
        <div><strong>{{ String(timer.seconds).padStart(2, '0') }}</strong><span>SEGUNDOS</span></div>
      </div>
    </div>
  </section>
</template>
