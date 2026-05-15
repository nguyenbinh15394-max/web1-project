document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('signup-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email    = document.getElementById('email').value;
        const name     = document.getElementById('name').value;
        const password = document.getElementById('password').value;
        const confirm  = document.getElementById('confirm-password').value;

        if (password !== confirm) {
            showToast('danger', 'Passwords do not match.');
            return;
        }
        try {
            await doRegister(email, name, password);
            showToast('success', 'Account created! Please login.');
            setTimeout(() => window.location.href = 'login.html', 1200);
        } catch (err) {
            showToast('danger', err.message || 'Registration failed.');
        }
    });
});
