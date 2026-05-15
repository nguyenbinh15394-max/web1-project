// AUTO-GENERATED: Handlebars templates for index page
(function () {
    Handlebars.templates = Handlebars.templates || {};

    // ── PRODUCTS template ──────────────────────────────
    Handlebars.templates['products'] = Handlebars.compile(`
        {{#each items}}
        <div class="text-center">
            <img src="{{imagepath}}" alt="{{title}}" class="mx-auto mb-4 h-24 object-contain"
                 onerror="this.src='images/icon-1.png'">
            <h3 class="font-heading text-2xl mb-2">{{title}}</h3>
            <p class="text-sm text-body text-center mb-3 leading-relaxed">{{summary}}</p>
            <a href="blog-detail.html?id={{id}}" class="read-more text-sm">Read more</a>
        </div>
        {{/each}}
    `);

    // ── NEWS template ──────────────────────────────────
    Handlebars.templates['news'] = Handlebars.compile(`
        {{#each items}}
        <div class="flex gap-4 items-start">
            <div class="news-date">
                <div class="text-xs font-bold uppercase">{{month}}</div>
                <div class="text-3xl font-bold leading-tight">{{day}}.</div>
            </div>
            <div>
                <h3 class="font-heading text-2xl mb-1 leading-tight">{{title}}</h3>
                <p class="text-sm text-body leading-relaxed mb-2">{{summary}}</p>
                <a href="blog-detail.html?id={{id}}" class="read-more text-sm">Read more</a>
            </div>
        </div>
        {{/each}}
    `);
})();
