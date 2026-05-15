document.addEventListener('DOMContentLoaded', async () => {
    // Nếu đã login thì redirect
    const user = await getCurrentUser();
    if (user) { window.location.href = 'index.html'; return; }

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email    = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        try {
            await doLogin(email, password);
            showToast('success', 'Logged in successfully!');
            setTimeout(() => window.location.href = 'index.html', 800);
        } catch (err) {
            showToast('danger', err.message || 'Invalid email or password.');
        }
    });
});
