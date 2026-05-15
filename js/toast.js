// ── TOAST ─────────────────────────────────────────────
function showToast(type = 'success', message = '') {
    const successEl = document.getElementById('toast-success');
    const dangerEl  = document.getElementById('toast-danger');
    if (type === 'success' && successEl) {
        successEl.querySelector('.toast-message').textContent = message || 'Item moved successfully.';
        successEl.classList.remove('hidden');
        setTimeout(() => successEl.classList.add('hidden'), 3500);
    }
    if (type === 'danger' && dangerEl) {
        dangerEl.querySelector('.toast-message').textContent = message || 'Item has been deleted.';
        dangerEl.classList.remove('hidden');
        setTimeout(() => dangerEl.classList.add('hidden'), 3500);
    }
}
// Close buttons
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('#toast-success button, #toast-danger button').forEach(btn => {
        btn.addEventListener('click', () => btn.closest('[id^="toast"]').classList.add('hidden'));
    });
});
