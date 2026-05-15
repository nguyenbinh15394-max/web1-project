Handlebars.registerHelper('formatDate', function(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleString('en-US', {
        weekday: 'short', year: 'numeric', month: 'short',
        day: 'numeric', timeZoneName: 'short'
    });
});

Handlebars.registerHelper('dateMonth', function(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleString('en-US', { month: 'short' }).toUpperCase();
});

Handlebars.registerHelper('dateDay', function(dateStr) {
    if (!dateStr) return '';
    return new Date(dateStr).getDate();
});
