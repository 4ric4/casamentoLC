<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../firebase/authClient.js'
import { fetchAdminMembership, fetchRsvps } from '../firebase/firestoreClient.js'
import { firebaseConfigured } from '../firebase/client.js'

const state = ref(firebaseConfigured ? 'loading' : 'unconfigured')
const email = ref('')
const password = ref('')
const user = ref(null)
const entries = ref([])
const errorMessage = ref('')
const busy = ref(false)
const refreshing = ref(false)
let authUnsubscribe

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

    state.value = 'checking-admin'
    try {
      const membership = await fetchAdminMembership(currentUser.uid)
      if (!membership.exists() || membership.data().active !== true) {
        state.value = 'forbidden'
        return
      }

      state.value = 'dashboard'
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

function formatDate(timestamp) {
  if (!timestamp?.toDate) return '—'
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(timestamp.toDate())
}
</script>

<template>
  <main class="admin-page">
    <header class="admin-header">
      <a class="brand" href="/">L <span>&</span> C</a>
      <span class="admin-label">ÁREA DOS NOIVOS</span>
      <button v-if="state === 'dashboard'" class="admin-logout" type="button" @click="logout">SAIR</button>
    </header>

    <section v-if="state === 'loading' || state === 'checking-admin'" class="admin-panel">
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

    <section v-else-if="state === 'forbidden'" class="admin-panel">
      <div class="eyebrow">ACESSO RESTRITO</div>
      <h1>Esta conta não é administradora</h1>
      <p>Cadastre o UID desta conta na coleção <code>admins</code> do Firestore e defina <code>active: true</code>.</p>
      <button class="button button-dark" type="button" @click="logout">SAIR</button>
    </section>

    <section v-else-if="state === 'dashboard'" class="admin-dashboard">
      <div class="eyebrow">PAINEL PRIVADO</div>
      <h1>Confirmações de presença</h1>
      <p class="admin-account">Conectado como {{ user?.email }}</p>
      <button class="admin-refresh" type="button" :disabled="refreshing" @click="refreshEntries">{{ refreshing ? 'ATUALIZANDO…' : 'ATUALIZAR LISTA' }}</button>
      <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>
      <p v-else-if="entries.length === 0" class="admin-empty">Ainda não há confirmações.</p>
      <div v-else class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr><th>Convidado</th><th>WhatsApp</th><th>Convite</th><th>Crianças</th><th>Observações</th><th>Recebido</th></tr></thead>
          <tbody>
            <tr v-for="entry in entries" :key="entry.id">
              <td>{{ entry.name }}</td><td>{{ entry.whatsapp }}</td><td>{{ entry.invitationType === 'family' ? 'Casal ou família' : 'Individual' }}</td><td>{{ entry.childrenCount }}</td><td>{{ entry.notes || '—' }}</td><td>{{ formatDate(entry.createdAt) }}</td>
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
