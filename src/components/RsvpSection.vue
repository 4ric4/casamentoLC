<script setup>
import { computed, ref } from 'vue'
import { firebaseConfigured } from '../firebase/client.js'

const invitationType = ref('individual')
const guestName = ref('')
const secondGuestName = ref('')
const whatsapp = ref('')
const notes = ref('')
const childrenCount = ref(0)
const submitted = ref(false)
const submitting = ref(false)
const submitError = ref('')
const remaining = computed(() => 250 - notes.value.length)

async function confirmAttendance() {
  submitError.value = ''
  if (!firebaseConfigured) {
    submitError.value = 'O cadastro ainda não está conectado ao Firebase.'
    return
  }

  submitting.value = true
  try {
    const { saveRsvp } = await import('../firebase/firestoreClient.js')
    await saveRsvp({
      name: guestName.value.trim(),
      secondName: invitationType.value === 'family' ? secondGuestName.value.trim() : '',
      whatsapp: whatsapp.value.trim(),
      notes: notes.value.trim(),
      invitationType: invitationType.value,
      childrenCount: invitationType.value === 'family' ? childrenCount.value : 0,
    })
    submitted.value = true
  } catch {
    submitError.value = 'Não foi possível enviar sua confirmação. Tente novamente em instantes.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="rsvp" class="rsvp-section section-pad">
    <div class="section-wrap rsvp-wrap">
      <div class="eyebrow">SUA PRESENÇA É ESSENCIAL</div>
      <h2>Confirmação de Presença</h2>
      <p class="section-intro">Por favor, confirme sua presença para organizarmos tudo com muito carinho.</p>
      <div class="rsvp-card">
        <div class="invite-tabs" role="tablist" aria-label="Tipo de convite">
          <button type="button" role="tab" :aria-selected="invitationType === 'individual'" :class="{ active: invitationType === 'individual' }" @click="invitationType = 'individual'">INDIVIDUAL</button>
          <button type="button" role="tab" :aria-selected="invitationType === 'family'" :class="{ active: invitationType === 'family' }" @click="invitationType = 'family'">CASAL OU FAMÍLIA</button>
        </div>
        <form class="rsvp-form" @submit.prevent="confirmAttendance">
          <label>{{ invitationType === 'family' ? 'NOME COMPLETO (1º CONVIDADO)' : 'NOME COMPLETO' }} <span>*</span><input v-model="guestName" required placeholder="Como podemos chamar você?" /></label>
          <label v-if="invitationType === 'family'">NOME COMPLETO (2º CONVIDADO) <span>*</span><input v-model="secondGuestName" required placeholder="Nome da segunda pessoa" /></label>
          <label>WHATSAPP <span>*</span><input v-model="whatsapp" required type="tel" placeholder="(00) 00000-0000" /></label>
          <div v-if="invitationType === 'family'" class="children-field">
            <div><strong>QUANTIDADE DE CRIANÇAS</strong><small>Até 7 anos de idade</small></div>
            <div class="counter"><button type="button" aria-label="Diminuir quantidade de crianças" :disabled="childrenCount === 0" @click="childrenCount = Math.max(0, childrenCount - 1)">−</button><span>{{ childrenCount }}</span><button type="button" aria-label="Aumentar quantidade de crianças" @click="childrenCount += 1">+</button></div>
          </div>
          <label>OBSERVAÇÕES <small>(opcional)</small><textarea v-model="notes" maxlength="250" rows="3" placeholder="Alguma informação que gostaria de compartilhar?"></textarea><small class="char-count">{{ remaining }} caracteres restantes</small></label>
          <button class="button button-dark submit-button" type="submit" :disabled="submitting || submitted">{{ submitting ? 'ENVIANDO…' : submitted ? 'PRESENÇA CONFIRMADA ✓' : 'CONFIRMAR PRESENÇA' }}</button>
          <p v-if="submitError" class="form-error" role="alert">{{ submitError }}</p>
          <p v-if="submitted" class="success-message" role="status">Obrigado, {{ guestName }}! Sua presença foi confirmada.</p>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.form-error{margin:0;text-align:center;color:#a2473c;font-family:'DM Sans',sans-serif;font-size:13px;line-height:1.6}
</style>
