// Shared utilities for StudyChat frontend
const API_BASE = 'http://localhost:3001';
async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const defaultHeaders = { 'Authorization': 'Bearer ' + token };
  if (options.body && !(options.body instanceof FormData)) {
    defaultHeaders['Content-Type'] = 'application/json';
  }
  const res = await fetch(API_BASE + endpoint, {
    credentials: 'include',
    headers: defaultHeaders,
    ...options
  });
  return res;
}
function escapeHtml(text) {
  if (!text) return '';
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
function formatTime(dateString) {
  return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString();
}