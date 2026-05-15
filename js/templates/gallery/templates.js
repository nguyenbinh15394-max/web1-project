(function () {
    Handlebars.templates = Handlebars.templates || {};

    // ── GALLERY CATEGORY FILTER ───────────────────────────
    Handlebars.templates['gallery-categories'] = Handlebars.compile(`
        <li class="me-2">
            <a href="#" onclick="filterGallery(null, this); return false;"
               class="inline-block px-4 py-2 text-cyan-600 border-b-2 border-cyan-600 active rounded-t-lg active-cat">Show All</a>
        </li>
        {{#each cats}}
        <li class="me-2">
            <a href="#" data-id="{{id}}" onclick="filterGallery({{id}}, this); return false;"
               class="inline-block px-4 py-2 border-b-2 border-transparent rounded-t-lg hover:text-cyan-600 hover:border-cyan-600 transition-colors">{{name}}</a>
        </li>
        {{/each}}
    `);

    // ── GALLERY GRID ──────────────────────────────────────
    Handlebars.templates['gallery'] = Handlebars.compile(`
        {{#each items}}
        <div class="gallery-item rounded overflow-hidden cursor-pointer" onclick="openLightbox('{{imagepath}}')">
            <img src="{{imagepath}}" alt="{{title}}" class="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                 onerror="this.onerror=null;this.src='images/icon-1.png'">
        </div>
        {{/each}}
    `);
})();
