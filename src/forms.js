export function readStored(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function storeValue(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The form still works during this session if storage is unavailable.
  }
}

export const liveForms = import.meta.env.VITE_NETLIFY_FORMS === 'true';

export async function sendForm(name, values) {
  if (!liveForms) return;
  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': name, ...values }),
  });
  if (!response.ok) throw new Error('El formulari no s’ha pogut enviar.');
}
