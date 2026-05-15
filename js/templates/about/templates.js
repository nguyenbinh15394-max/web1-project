(function () {
    Handlebars.templates = Handlebars.templates || {};

    Handlebars.templates['aboutus'] = Handlebars.compile(`
        <img src="{{imagepath}}" alt="{{title}}" class="float-start m-8 w-40 h-auto rounded"
             onerror="this.src='images/about_1.jpg'">
        <p class="font-semibold mb-2">{{title}}</p>
        <p class="py-4 pr-8 text-justify">{{{description}}}</p>
        <div class="clear-both"></div>
    `);

    Handlebars.templates['visions'] = Handlebars.compile(`
        {{#each items}}
        <div class="flex gap-4 mb-6 items-start">
            <img src="{{imagepath}}" alt="{{title}}" class="w-20 h-20 object-cover rounded flex-shrink-0"
                 onerror="this.style.display='none'">
            <div>
                <h3 class="font-heading text-2xl mb-1">{{title}}</h3>
                <p class="text-body text-sm leading-relaxed">{{summary}}</p>
            </div>
        </div>
        {{/each}}
    `);

    Handlebars.templates['testimonials'] = Handlebars.compile(`
        {{#each items}}
        <div class="bg-white rounded-lg p-6">
            <img src="images/quot.png" alt="quote" class="mb-2 w-8" onerror="this.style.display='none'">
            <p class="text-sm leading-relaxed text-justify mb-4">{{message}}</p>
        </div>
        {{/each}}
    `);

    Handlebars.templates['team'] = Handlebars.compile(`
        {{#each members}}
        <div>
            <img src="{{thumbpath}}" alt="{{title}}" class="w-full h-48 object-cover rounded mb-3"
                 onerror="this.src='images/our-team/team_1.jpg'">
            <h3 class="font-heading text-2xl">{{title}}</h3>
            <p class="text-body text-sm">{{summary}}</p>
        </div>
        {{/each}}
    `);
})();
