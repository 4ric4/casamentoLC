<script setup>
import { ref } from 'vue'
import pixQr from '../../pix-qr.png'

const pixKey = '00020126330014BR.GOV.BCB.PIX0111074858971605204000053039865802BR5925Leandro de oliveira Corde6008Brasilia62070503***63048BAA'
const pixCopied = ref(false)
const pixCopyFailed = ref(false)

async function copyPixKey() {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(pixKey)
    } else {
      const field = document.createElement('textarea')
      field.value = pixKey
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand('copy')
      field.remove()
      if (!copied) throw new Error('A cópia foi recusada pelo navegador.')
    }
    pixCopied.value = true
    pixCopyFailed.value = false
    window.setTimeout(() => { pixCopied.value = false }, 2200)
  } catch {
    pixCopyFailed.value = true
    window.setTimeout(() => { pixCopyFailed.value = false }, 2600)
  }
}
</script>

<template>
  <section id="presentes" class="gifts-section section-pad">
    <div class="section-wrap gifts-layout">
      <div class="gift-copy">
        <div class="eyebrow">LISTA DE PRESENTES</div>
        <h2>Presentes<br /><span>de Coração</span></h2>
        <div class="ornament">✦</div>
        <p>Já construímos nosso cantinho e agora estamos prestes a iniciar uma nova história juntos!</p>
        <p>Para quem desejar nos presentear, preparamos esta opção com muito carinho. Sua lembrança nos ajudará a realizar novos sonhos e será recebida com muito amor e gratidão.</p>
      </div>
      <div class="pix-card">
        <div class="pix-overline">UM PRESENTE CHEIO DE CARINHO</div>
        <img :src="pixQr" alt="QR Code Pix enviado pelos noivos" class="pix-qr" />
        <p class="pix-caption">Escaneie o QR Code com o app do seu banco</p>
        <div class="pix-key-block">
          <span>PIX COPIA E COLA</span>
          <strong>074.858.971-60</strong>
          <button type="button" class="copy-pix-button" @click="copyPixKey">{{ pixCopied ? 'PIX COPIADO ✓' : pixCopyFailed ? 'NÃO FOI POSSÍVEL COPIAR' : 'COPIAR CHAVE PIX' }}</button>
        </div>
        <div class="pix-heart">♡</div>
        <p class="pix-thanks">Muito obrigado por fazer parte<br />da nossa história.</p>
      </div>
    </div>
  </section>
</template>
