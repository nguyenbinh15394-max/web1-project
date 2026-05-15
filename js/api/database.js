// ══════════════════════════════════════════════════════
// DATABASE.JS — Supabase client + API
// Thay SUPABASE_URL và SUPABASE_ANON_KEY
// ══════════════════════════════════════════════════════
const SUPABASE_URL = 'https://xagyerqedloblhqdjfvu.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_VYhzZyDS5wt0Kdaj7ibsGw_Nu4AOYoP';

const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ── AUTH ──────────────────────────────────────────────
async function getCurrentUser() {
    const { data: { user } } = await sb.auth.getUser();
    return user;
}
async function doRegister(email, name, password) {
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name } } });
    if (error) throw error;
    return data;
}
async function doLogin(email, password) {
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
}
async function doLogout() {
    const { error } = await sb.auth.signOut();
    if (error) throw error;
}
async function doUpdateProfile(name) {
    const { data, error } = await sb.auth.updateUser({ data: { name } });
    if (error) throw error;
    return data;
}

// ── PRODUCTS (category_id = 1) ────────────────────────
async function getProducts() {
    const { data, error } = await sb.from('information').select('*').eq('category_id', 1).order('id');
    if (error) throw error;
    return data;
}

// ── ABOUT (category_id = 2) ───────────────────────────
async function getAbout() {
    const { data, error } = await sb.from('information').select('*').eq('category_id', 2).order('id').limit(1);
    if (error) throw error;
    return data[0];
}

// ── NEWS (category_id = 3) ────────────────────────────
async function getNews() {
    const { data, error } = await sb.from('information').select('*').eq('category_id', 3).order('id');
    if (error) throw error;
    return data;
}

// ── VISIONS (category_id = 4) ────────────────────────
async function getVisions() {
    const { data, error } = await sb.from('information').select('*').eq('category_id', 4).order('id');
    if (error) throw error;
    return data;
}

// ── TEAM (category_id = 5) ────────────────────────────
async function getTeam() {
    const { data, error } = await sb.from('information').select('*').eq('category_id', 5).order('id');
    if (error) throw error;
    return data;
}

// ── TESTIMONIALS ──────────────────────────────────────
async function getTestimonials() {
    const { data, error } = await sb.from('testimonials').select('*').order('id');
    if (error) throw error;
    return data;
}

// ── GALLERY CATEGORIES (type = 'gallery') ─────────────
async function getGalleryCategories() {
    const { data, error } = await sb.from('categories').select('*').eq('type', 'gallery').order('id');
    if (error) throw error;
    return data;
}

// ── GALLERY ───────────────────────────────────────────
// Chỉ select('*'): embed "categories(...)" cần FK information→categories trên Supabase.
async function getGallery(categoryId = null) {
    if (categoryId) {
        const { data, error } = await sb.from('information').select('*').eq('category_id', categoryId).order('id');
        if (error) throw error;
        return data;
    }
    const cats = await getGalleryCategories();
    const ids = cats.map(c => c.id);
    if (!ids.length) return [];
    const { data, error } = await sb.from('information').select('*').in('category_id', ids).order('id');
    if (error) throw error;
    return data;
}

// ── BLOG CATEGORIES (type = 'blogs') ─────────────────
async function getBlogCategories() {
    const { data, error } = await sb.from('categories').select('*').eq('type', 'blogs').order('id');
    if (error) throw error;
    return data;
}

// ── BLOGS ─────────────────────────────────────────────
async function getBlogs({ categoryId = null, page = 1, limit = 2 } = {}) {
    const cats = await getBlogCategories();
    const nameById = Object.fromEntries(cats.map((c) => [String(c.id), c.name]));
    let catIds;
    if (categoryId) {
        catIds = [parseInt(categoryId, 10)];
    } else {
        catIds = cats.map(c => c.id);
    }
    if (!catIds.length) return { data: [], count: 0 };
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    const { data, error, count } = await sb
        .from('information')
        .select('*', { count: 'exact' })
        .in('category_id', catIds)
        .order('id', { ascending: false })
        .range(from, to);
    if (error) throw error;
    const rows = (data || []).map((row) => ({
        ...row,
        categories: { id: row.category_id, name: nameById[String(row.category_id)] || '' },
    }));
    return { data: rows, count };
}

async function getBlogById(id) {
    const { data, error } = await sb.from('information').select('*').eq('id', id).single();
    if (error) throw error;
    const { data: cat } = await sb
        .from('categories')
        .select('name')
        .eq('id', data.category_id)
        .maybeSingle();
    return { ...data, categories: cat ? { name: cat.name } : { name: '' } };
}

// ── COMMENTS ──────────────────────────────────────────
async function getComments(infoId) {
    const { data, error } = await sb.from('comments').select('*, users(name)').eq('information_id', infoId).order('created_at');
    if (error) throw error;
    return data;
}
async function addComment(infoId, content, authorId) {
    const { error } = await sb.from('comments').insert({ information_id: infoId, content, author_id: authorId });
    if (error) throw error;
}

// ── NEWSLETTER ────────────────────────────────────────
async function subscribeNewsletter(email) {
    const { error } = await sb.from('newsletter').insert({ email });
    if (error) throw error;
}

// ── CONTACT ───────────────────────────────────────────
async function sendContact({ name, email, subject, message }) {
    const { error } = await sb.from('contacts').insert({ name, email, subject, message });
    if (error) throw error;
}
