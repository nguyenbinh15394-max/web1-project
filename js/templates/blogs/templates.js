(function () {
    Handlebars.templates = Handlebars.templates || {};

    // ── BLOG LIST ─────────────────────────────────────────
    Handlebars.templates['blogs'] = Handlebars.compile(`
        {{#each blogs}}
        <div class="mb-8 pb-8 border-b border-gray-200">
            <h2 class="font-heading text-3xl mb-1">
                <a href="blog-detail.html?id={{id}}" class="hover:text-cyan-600 transition-colors">{{title}}</a>
            </h2>
            <p class="text-sm text-body mb-3">
                by Anonymous in
                <a href="blogs.html?cat={{category_id}}" class="text-cyan-600 hover:underline">{{categories.name}}</a>
                on {{formatDate created_at}}
                <a href="blog-detail.html?id={{id}}" class="text-cyan-600 hover:underline ms-2">Comments (0)</a>
            </p>
            <div class="flex gap-4 items-start">
                {{#if thumbpath}}
                <img src="{{thumbpath}}" alt="{{title}}" class="w-48 h-32 object-cover rounded flex-shrink-0"
                     onerror="this.style.display='none'">
                {{/if}}
                <div>
                    <p class="text-sm text-neutral-700 leading-relaxed text-justify">{{summary}}</p>
                    <a href="blog-detail.html?id={{id}}" class="read-more text-sm mt-2 inline-block">Read more...</a>
                </div>
            </div>
        </div>
        {{/each}}
    `);

    // ── CATEGORIES SIDEBAR ────────────────────────────────
    Handlebars.templates['categories'] = Handlebars.compile(`
        <li class="mb-2">
            <a href="#" onclick="filterByCategory(null, this); return false;"
               class="flex items-center gap-2 text-sm hover:text-cyan-600 transition-colors active-cat">
                <svg class="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                Show All
            </a>
        </li>
        {{#each cats}}
        <li class="mb-2">
            <a href="#" data-id="{{id}}" onclick="filterByCategory({{id}}, this); return false;"
               class="flex items-center gap-2 text-sm hover:text-cyan-600 transition-colors">
                <svg class="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"/></svg>
                {{name}}
            </a>
        </li>
        {{/each}}
    `);

    // ── PAGINATION ────────────────────────────────────────
    Handlebars.templates['pagination'] = Handlebars.compile(`
        <nav class="flex justify-center mt-8">
            <ul class="flex items-center gap-1">
                {{#if hasPrev}}
                <li><a href="#" onclick="goToPage({{prevPage}}); return false;" class="px-3 py-2 border rounded hover:bg-gray-100">&lsaquo;</a></li>
                {{/if}}
                {{#each pages}}
                <li><a href="#" onclick="goToPage({{this}}); return false;" class="px-3 py-2 border rounded {{#if ../isCurrentPage}}bg-cyan-600 text-white border-cyan-600{{else}}hover:bg-gray-100{{/if}}">{{this}}</a></li>
                {{/each}}
                {{#if hasNext}}
                <li><a href="#" onclick="goToPage({{nextPage}}); return false;" class="px-3 py-2 border rounded hover:bg-gray-100">&rsaquo;</a></li>
                {{/if}}
            </ul>
        </nav>
    `);
})();
