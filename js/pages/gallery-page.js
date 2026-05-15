function openLightbox(src) {
    let lb = document.getElementById('lightbox-overlay');
    if (!lb) {
        lb = document.createElement('div');
        lb.id = 'lightbox-overlay';
        lb.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.88);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:pointer';
        lb.innerHTML = `<img id="lightbox-img" src="${src}" style="max-width:90vw;max-height:85vh;border-radius:8px" alt="">
                        <button onclick="document.getElementById('lightbox-overlay').remove()" style="position:absolute;top:20px;right:28px;color:#fff;font-size:2.5rem;background:none;border:none;cursor:pointer">&times;</button>`;
        lb.onclick = (e) => { if (e.target === lb) lb.remove(); };
        document.body.appendChild(lb);
    } else {
        document.getElementById('lightbox-img').src = src;
    }
}

async function filterGallery(categoryId, el) {
    document.querySelectorAll('#categories a').forEach(a => {
        a.classList.remove('text-cyan-600', 'border-cyan-600', 'border-b-2');
        a.classList.add('border-transparent');
    });
    el?.classList.add('text-cyan-600', 'border-cyan-600', 'border-b-2');
    el?.classList.remove('border-transparent');

    document.getElementById('gallery').innerHTML = '<img src="./images/system/preloader.gif" alt="">';
    try {
        const items = await getGallery(categoryId == null ? null : Number(categoryId));
        if (!items || !items.length) {
            document.getElementById('gallery').innerHTML = '<p class="text-body col-span-4 py-8 text-center">No images found.</p>';
            return;
        }
        document.getElementById('gallery').innerHTML = Handlebars.templates['gallery']({ items });
    } catch (e) {
        console.error('Gallery error:', e);
        document.getElementById('gallery').innerHTML = '<p class="text-red-400 col-span-4 py-8 text-center">Could not load gallery.</p>';
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const cats = await getGalleryCategories();
        document.getElementById('categories').innerHTML = Handlebars.templates['gallery-categories']({ cats });
    } catch (e) {
        document.getElementById('categories').innerHTML = '';
    }
    await filterGallery(null, document.querySelector('#categories .active-cat'));
});
