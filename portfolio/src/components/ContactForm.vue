<script setup>
import { onMounted, ref } from 'vue'
import { profile } from '../data/portfolio.js'

const name = ref('')
const email = ref('')
const message = ref('')

const nameError = ref('')
const emailError = ref('')
const messageError = ref('')
const statusMessage = ref('')
const statusType = ref('success')
const isSubmitting = ref(false)

const nameInput = ref(null)
const emailInput = ref(null)
const messageInput = ref(null)

const SAVED_CLIENT_KEY = 'portfolio_client_contact'

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVED_CLIENT_KEY) || 'null')
    if (saved?.name) name.value = saved.name
    if (saved?.email) email.value = saved.email
  } catch {
    // Ignore storage errors
  }
})

function validateField(field) {
  if (field === 'name') {
    nameError.value = name.value.trim() ? '' : 'Please enter your name.'
  } else if (field === 'email') {
    const el = emailInput.value
    if (!email.value.trim()) {
      emailError.value = 'Please enter your email address.'
    } else if (el && !el.validity.valid) {
      emailError.value = 'Please enter a valid email address.'
    } else {
      emailError.value = ''
    }
  } else if (field === 'message') {
    messageError.value =
      message.value.trim().length >= 10
        ? ''
        : 'Please write a short message (at least 10 characters).'
  }
}

function clearError(field) {
  if (field === 'name') nameError.value = ''
  if (field === 'email') emailError.value = ''
  if (field === 'message') messageError.value = ''
}

async function handleSubmit() {
  if (isSubmitting.value) return

  validateField('name')
  validateField('email')
  validateField('message')

  if (nameError.value) {
    nameInput.value?.focus()
    return
  }
  if (emailError.value) {
    emailInput.value?.focus()
    return
  }
  if (messageError.value) {
    messageInput.value?.focus()
    return
  }

  const clientName = name.value.trim()
  const clientEmail = email.value.trim()
  const clientMessage = message.value.trim()

  try {
    localStorage.setItem(
      SAVED_CLIENT_KEY,
      JSON.stringify({ name: clientName, email: clientEmail }),
    )
  } catch {
    // Ignore storage errors
  }

  isSubmitting.value = true
  statusMessage.value = ''

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: clientName,
          email: clientEmail,
          _replyto: clientEmail,
          _subject: `Portfolio message from ${clientName}`,
          message: clientMessage,
        }),
      },
    )

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`)
    }

    statusType.value = 'success'
    statusMessage.value = `Thanks, ${clientName}! Your message has been sent to ${profile.email} with your email (${clientEmail}) attached for reply.`
    message.value = ''
  } catch {
    statusType.value = 'error'
    statusMessage.value = `Could not send automatically right now. Please email ${profile.email} directly.`
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    class="contact-form"
    aria-labelledby="contact-heading"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <div class="field">
      <label for="contact-name">
        Name <span aria-hidden="true">*</span>
      </label>
      <input
        id="contact-name"
        ref="nameInput"
        v-model="name"
        name="name"
        type="text"
        autocomplete="name"
        enterkeyhint="next"
        required
        :aria-invalid="nameError ? 'true' : undefined"
        :aria-describedby="nameError ? 'name-error' : undefined"
        @blur="name && validateField('name')"
        @input="clearError('name')"
      />
      <p v-if="nameError" id="name-error" class="error-text" role="alert">
        {{ nameError }}
      </p>
    </div>

    <div class="field">
      <label for="contact-email">
        Email <span aria-hidden="true">*</span>
      </label>
      <input
        id="contact-email"
        ref="emailInput"
        v-model="email"
        name="email"
        type="email"
        autocomplete="email"
        autocorrect="off"
        autocapitalize="none"
        spellcheck="false"
        enterkeyhint="next"
        required
        :aria-invalid="emailError ? 'true' : undefined"
        :aria-describedby="emailError ? 'email-error' : undefined"
        @blur="email && validateField('email')"
        @input="clearError('email')"
      />
      <p v-if="emailError" id="email-error" class="error-text" role="alert">
        {{ emailError }}
      </p>
    </div>

    <div class="field">
      <label for="contact-message">
        Message <span aria-hidden="true">*</span>
      </label>
      <textarea
        id="contact-message"
        ref="messageInput"
        v-model="message"
        name="message"
        rows="4"
        minlength="10"
        required
        :aria-invalid="messageError ? 'true' : undefined"
        :aria-describedby="messageError ? 'message-error' : 'message-hint'"
        @blur="message && validateField('message')"
        @input="clearError('message')"
      />
      <p v-if="messageError" id="message-error" class="error-text" role="alert">
        {{ messageError }}
      </p>
      <p v-else id="message-hint" class="hint-text">
        At least 10 characters.
      </p>
    </div>

    <div class="form-actions">
      <button class="btn btn-primary" type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Sending...' : 'Send message' }}
      </button>
    </div>

    <p
      v-if="statusMessage"
      class="status-text"
      :class="{ 'status-error': statusType === 'error' }"
      role="status"
      aria-live="polite"
    >
      {{ statusMessage }}
    </p>
  </form>
</template>

<style scoped>
.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-inline-size: 34rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

label {
  font-weight: 600;
  color: var(--text-strong);
  font-size: 0.9375rem;
}

input,
textarea {
  font: inherit;
  font-size: max(1rem, 1em);
  min-block-size: 48px;
  padding: 0.625rem 0.875rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-strong);
}

textarea {
  resize: vertical;
  min-block-size: 7.5rem;
}

input:user-invalid,
textarea:user-invalid,
[aria-invalid='true'] {
  border-color: var(--danger);
}

.hint-text {
  font-size: 0.875rem;
  color: var(--text);
}

.error-text {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--danger);
}

.status-text {
  padding: 0.875rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--success);
  background: var(--surface);
  color: var(--success);
  font-weight: 500;
}

.status-error {
  border-color: var(--danger);
  color: var(--danger);
}

.form-actions {
  display: flex;
  align-items: center;
}

.btn[disabled] {
  opacity: 0.7;
  cursor: wait;
}
</style>
