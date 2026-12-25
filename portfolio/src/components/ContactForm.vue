<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')

const nameError = ref('')
const emailError = ref('')
const messageError = ref('')
const statusMessage = ref('')

const nameInput = ref(null)
const emailInput = ref(null)
const messageInput = ref(null)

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

function handleSubmit() {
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

  statusMessage.value = `Thanks, ${name.value.trim()}! Your message is ready — connect this form to your email or API endpoint to send live.`
  name.value = ''
  email.value = ''
  message.value = ''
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
      <button class="btn btn-primary" type="submit">Send message</button>
    </div>

    <p v-if="statusMessage" class="status-text" role="status" aria-live="polite">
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

.form-actions {
  display: flex;
  align-items: center;
}
</style>
