<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../firebase/authClient.js'
import { deleteRsvp, fetchRsvps } from '../firebase/firestoreClient.js'
import { firebaseConfigured } from '../firebase/client.js'

const state = ref(firebaseConfigured ? 'loading' : 'unconfigured')
const email = ref('')
const password = ref('')
const user = ref(null)
const entries = ref([])
const searchName = ref('')
const appliedSearchName = ref('')
const deletingId = ref('')
const errorMessage = ref('')
const busy = ref(false)
const refreshing = ref(false)
let authUnsubscribe
const filteredEntries = computed(() => {
  const query = appliedSearchName.value.trim().toLocaleLowerCase('pt-BR')
  if (!query) return entries.value
  return entries.value.filter((entry) => `${entry.name} ${entry.secondName || ''}`.toLocaleLowerCase('pt-BR').includes(query))
})

function guestNames(entry) {
  return [entry.name, entry.secondName].filter(Boolean).join(' & ')
}

onMounted(() => {
  if (!firebaseConfigured) return
  authUnsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    errorMessage.value = ''
    user.value = currentUser
    entries.value = []

    if (!currentUser) {
      state.value = 'login'
      return
    }

    state.value = 'dashboard'
    try {
      await refreshEntries()
    } catch {
      state.value = 'error'
      errorMessage.value = 'Não foi possível validar seu acesso. Confira a configuração do Firebase.'
    }
  })
})

onUnmounted(() => authUnsubscribe?.())

async function refreshEntries() {
  refreshing.value = true
  errorMessage.value = ''
  try {
    entries.value = await fetchRsvps()
  } catch {
    errorMessage.value = 'Não foi possível carregar as confirmações. Confira as regras do Firestore.'
  } finally {
    refreshing.value = false
  }
}

async function login() {
  busy.value = true
  errorMessage.value = ''
  try {
    await signInWithEmailAndPassword(auth, email.value.trim(), password.value)
  } catch {
    errorMessage.value = 'E-mail ou senha inválidos.'
  } finally {
    busy.value = false
  }
}

async function logout() {
  await signOut(auth)
}

async function removeEntry(entry) {
  const confirmed = window.confirm(`Remover a confirmação de ${entry.name}? Esta ação não pode ser desfeita.`)
  if (!confirmed) return

  deletingId.value = entry.id
  errorMessage.value = ''
  try {
    await deleteRsvp(entry.id)
    entries.value = entries.value.filter((item) => item.id !== entry.id)
  } catch {
    errorMessage.value = 'Não foi possível remover esta confirmação. Confira as regras do Firestore.'
  } finally {
    deletingId.value = ''
  }
}

function formatDate(timestamp) {
  if (!timestamp?.toDate) return '—'
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(timestamp.toDate())
}

function csvCell(value) {
  const safeValue = String(value ?? '').replace(/^[=+\-@]/, "'$&")
  return `"${safeValue.replaceAll('"', '""')}"`
}

function exportSpreadsheet() {
  const headers = ['Convidado(s)', 'WhatsApp', 'Tipo de convite', 'Crianças', 'Observações', 'Recebido em']
  const rows = filteredEntries.value.map((entry) => [
    guestNames(entry),
    entry.whatsapp,
    entry.invitationType === 'family' ? 'Casal ou família' : 'Individual',
    entry.childrenCount,
    entry.notes || '',
    formatDate(entry.createdAt),
  ])
  const csv = [headers, ...rows].map((row) => row.map(csvCell).join(';')).join('\r\n')
  const blob = new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'confirmacoes-leandro-e-caroline.csv'
  link.click()
  URL.revokeObjectURL(url)
}

function exportPdf() {
  window.print()
}

function searchGuests() {
  appliedSearchName.value = searchName.value
}
</script>

<template>
  <main class="admin-page">
    <header class="admin-header">
      <a class="brand" href="/">L <span>&</span> C</a>
      <span class="admin-label">ÁREA DOS NOIVOS</span>
      <button v-if="state === 'dashboard'" class="admin-logout" type="button" @click="logout">SAIR</button>
    </header>

    <section v-if="state === 'loading'" class="admin-panel">
      <div class="eyebrow">LEANDRO & CAROLINE</div>
      <h1>Verificando acesso</h1>
      <p>Aguarde um instante.</p>
    </section>

    <section v-else-if="state === 'unconfigured'" class="admin-panel">
      <div class="eyebrow">CONFIGURAÇÃO NECESSÁRIA</div>
      <h1>Firebase ainda não conectado</h1>
      <p>Configure as variáveis VITE_FIREBASE_* no arquivo local e na Vercel antes de entrar.</p>
    </section>

    <section v-else-if="state === 'login'" class="admin-panel">
      <div class="eyebrow">LEANDRO & CAROLINE</div>
      <h1>Entrar na área dos noivos</h1>
      <p>Acesse as confirmações de presença com sua conta de administrador.</p>
      <form class="admin-login-form" @submit.prevent="login">
        <label>E-MAIL<input v-model="email" type="email" autocomplete="username" required /></label>
        <label>SENHA<input v-model="password" type="password" autocomplete="current-password" required /></label>
        <button class="button button-dark" type="submit" :disabled="busy">{{ busy ? 'ENTRANDO…' : 'ENTRAR' }}</button>
      </form>
      <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
    </section>

    <section v-else-if="state === 'dashboard'" class="admin-dashboard">
      <div class="eyebrow">PAINEL PRIVADO</div>
      <h1>Confirmações de presença</h1>
      <p class="admin-account">Conectado como {{ user?.email }}</p>
      <div class="admin-actions">
        <button class="admin-refresh" type="button" :disabled="refreshing" @click="refreshEntries">{{ refreshing ? 'ATUALIZANDO…' : 'ATUALIZAR LISTA' }}</button>
        <button class="admin-refresh" type="button" :disabled="filteredEntries.length === 0" @click="exportSpreadsheet">BAIXAR PLANILHA</button>
        <button class="admin-refresh" type="button" :disabled="filteredEntries.length === 0" @click="exportPdf">SALVAR COMO PDF</button>
      </div>
      <form v-if="entries.length" class="admin-search" role="search" @submit.prevent="searchGuests">
        <label for="guest-search">PESQUISAR CONVIDADO</label>
        <div class="admin-search-control">
          <input id="guest-search" v-model="searchName" type="search" placeholder="Digite o nome" />
          <button type="submit" aria-label="Pesquisar convidado" title="Pesquisar">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4.2 4.2" /></svg>
          </button>
        </div>
      </form>
      <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
      <p v-else-if="entries.length === 0" class="admin-empty">Ainda não há confirmações.</p>
      <p v-else-if="filteredEntries.length === 0" class="admin-empty">Nenhum convidado encontrado com esse nome.</p>
      <div v-else class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>Convidado</th><th>WhatsApp</th><th>Convite</th><th>Crianças</th><th>Observações</th><th>Recebido</th><th>Ação</th></tr></thead>
          <tbody>
            <tr v-for="entry in filteredEntries" :key="entry.id">
              <td>{{ guestNames(entry) }}</td><td>{{ entry.whatsapp }}</td><td>{{ entry.invitationType === 'family' ? 'Casal ou família' : 'Individual' }}</td><td>{{ entry.childrenCount }}</td><td>{{ entry.notes || '—' }}</td><td>{{ formatDate(entry.createdAt) }}</td><td><button class="admin-delete" type="button" :disabled="deletingId === entry.id" @click="removeEntry(entry)">{{ deletingId === entry.id ? 'REMOVENDO…' : 'REMOVER' }}</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-else class="admin-panel">
      <div class="eyebrow">ERRO DE ACESSO</div>
      <h1>Não foi possível abrir o painel</h1>
      <p>{{ errorMessage }}</p>
      <a class="text-link" href="/">VOLTAR AO CONVITE</a>
    </section>
  </main>
</template>

<style src="./AdminPage.css"></style>
