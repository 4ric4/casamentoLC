<script setup>
import { ref } from 'vue'

const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="main-header">
    <a class="brand" href="#inicio" @click="closeMenu">L <span>&</span> C</a>
    <nav class="desktop-nav" aria-label="Navegação principal">
      <a href="#historia">Nossa história</a>
      <a href="#cerimonia">O grande dia</a>
      <a href="#presentes">Presentes</a>
    </nav>
    <div class="header-actions">
      <a class="button button-gold header-rsvp desktop-rsvp" href="#rsvp">CONFIRMAR PRESENÇA</a>
      <button
        class="menu-toggle"
        type="button"
        :aria-label="menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'"
        :aria-expanded="menuOpen"
        aria-controls="mobile-navigation"
        @click="menuOpen = !menuOpen"
      >
        <span></span><span></span><span></span>
      </button>
    </div>
    <nav v-if="menuOpen" id="mobile-navigation" class="mobile-nav" aria-label="Navegação móvel">
      <a href="#historia" @click="closeMenu">Nossa história</a>
      <a href="#cerimonia" @click="closeMenu">O grande dia</a>
      <a href="#presentes" @click="closeMenu">Presentes</a>
      <a class="mobile-rsvp" href="#rsvp" @click="closeMenu">Confirmar presença</a>
    </nav>
  </header>
</template>
