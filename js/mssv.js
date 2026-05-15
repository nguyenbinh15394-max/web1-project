// ── AUTH STATE + NAVBAR ───────────────────────────────
async function initAuthState() {
    const user = await getCurrentUser();
    if (user) {
        document.body.classList.add('logged-in');
        // Prefill profile modal
        const emailEl = document.getElementById('user-email');
        const nameEl  = document.getElementById('user-name');
        const idEl    = document.getElementById('user-id');
        if (emailEl) emailEl.value = user.email;
        if (nameEl)  nameEl.value  = user.user_metadata?.name || '';
        if (idEl)    idEl.value    = user.id;
    }
    // Logout buttons
    document.querySelectorAll('.logout-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            await doLogout();
            document.body.classList.remove('logged-in');
            showToast('success', 'Logged out successfully.');
            setTimeout(() => window.location.href = 'index.html', 800);
        });
    });
    // Profile form
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('user-name').value;
            const msgEl = document.getElementById('user-message');
            try {
                await doUpdateProfile(name);
                if (msgEl) { msgEl.textContent = ''; msgEl.classList.remove('text-red-500'); }
                showToast('success', 'Profile updated successfully!');
                document.getElementById('close-btn')?.click();
            } catch(err) {
                if (msgEl) { msgEl.textContent = err.message; msgEl.classList.add('text-red-500'); }
            }
        });
    }
    return user;
}

// Highlight active nav link
function highlightActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a, footer a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === page) {
            a.classList.add('text-cyan-600!', 'font-bold');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initAuthState();
    highlightActiveNav();
});
