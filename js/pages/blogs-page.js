const BLOGS_PER_PAGE = 2;
let currentPage = 1;
let currentCatId = null;

const params = new URLSearchParams(location.search);
if (params.get('cat')) currentCatId = parseInt(params.get('cat'));

async function loadBlogs(page = 1, catId = null) {
    currentPage = page;
    currentCatId = catId;
    document.getElementById('blogs').innerHTML = '<img src="./images/system/preloader.gif" alt="">';
    try {
        const { data: blogs, count } = await getBlogs({ categoryId: catId, page, limit: BLOGS_PER_PAGE });
        document.getElementById('blogs').innerHTML = Handlebars.templates['blogs']({ blogs });
        const totalPages = Math.ceil(count / BLOGS_PER_PAGE);
        if (totalPages > 1) {
            const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
            document.getElementById('blogs').insertAdjacentHTML('beforeend',
                Handlebars.templates['pagination']({ pages, hasPrev: page > 1, hasNext: page < totalPages, prevPage: page - 1, nextPage: page + 1 }));
        }
    } catch (e) {
        document.getElementById('blogs').innerHTML = '<p class="text-red-400 py-8">Could not load blogs.</p>';
    }
}

window.goToPage = (page) => loadBlogs(page, currentCatId);
window.filterByCategory = async (catId, el) => {
    document.querySelectorAll('#categories a').forEach(a => a.classList.remove('text-cyan-600', 'font-bold'));
    el?.classList.add('text-cyan-600', 'font-bold');
    await loadBlogs(1, catId);
};

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const cats = await getBlogCategories();
        document.getElementById('categories').innerHTML = Handlebars.templates['categories']({ cats });
        if (currentCatId) {
            document.querySelector(`#categories a[data-id="${currentCatId}"]`)?.classList.add('text-cyan-600', 'font-bold');
        } else {
            document.querySelector('#categories .active-cat')?.classList.add('text-cyan-600', 'font-bold');
        }
    } catch (e) {
        document.getElementById('categories').innerHTML = '';
    }
    await loadBlogs(1, currentCatId);
});
