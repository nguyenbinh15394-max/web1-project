async function signup(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    try {
        await subscribeNewsletter(email);
        showToast('success', 'Subscribed successfully!');
        document.getElementById('email').value = '';
    } catch (err) {
        showToast('danger', err.message || 'Could not subscribe.');
    }
}

async function loadProducts() {
    const container = document.getElementById('products');
    try {
        const items = await getProducts();
        container.innerHTML = Handlebars.templates['products']({ items });
    } catch (e) {
        container.innerHTML = '<p class="text-body col-span-4 text-center py-8">Could not load products.</p>';
    }
}

async function loadNews() {
    const container = document.getElementById('news');
    try {
        const rawItems = await getNews();
        const items = rawItems.map(n => {
            const d = new Date(n.created_at);
            return { ...n, month: d.toLocaleString('en-US', { month: 'short' }), day: d.getDate() };
        });
        container.innerHTML = Handlebars.templates['news']({ items });
    } catch (e) {
        container.innerHTML = '<p class="text-body col-span-3 text-center py-8">Could not load news.</p>';
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await loadProducts();
    await loadNews();
});
