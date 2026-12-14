<script setup>
import { WeddingEvent } from './domain/WeddingEvent.js'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StorySection from './components/StorySection.vue'
import CountdownSection from './components/CountdownSection.vue'
import LocationSection from './components/LocationSection.vue'
import GiftsSection from './components/GiftsSection.vue'
import RsvpSection from './components/RsvpSection.vue'
import SiteFooter from './components/SiteFooter.vue'

const event = new WeddingEvent()
</script>

<template>
  <div class="site-shell">
    <SiteHeader />
    <main>
      <HeroSection :event="event" />
      <StorySection />
      <CountdownSection :date="event.date" :date-label="event.dateLabel" />
      <LocationSection :locations="event.locations" :short-date="event.shortDate" />
      <GiftsSection />
      <RsvpSection />
    </main>
    <SiteFooter />
  </div>
</template>
