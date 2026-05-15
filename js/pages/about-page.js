document.addEventListener('DOMContentLoaded', async () => {
    try {
        const about = await getAbout();
        document.getElementById('aboutus').innerHTML = Handlebars.templates['aboutus'](about);
    } catch (e) {
        document.getElementById('aboutus').innerHTML = '<p class="text-red-400">Could not load content.</p>';
    }
    try {
        const items = await getVisions();
        document.getElementById('visions').innerHTML = Handlebars.templates['visions']({ items });
    } catch (e) {
        document.getElementById('visions').innerHTML = '';
    }
    try {
        const items = await getTestimonials();
        document.getElementById('testimonials').innerHTML = Handlebars.templates['testimonials']({ items });
    } catch (e) {
        document.getElementById('testimonials').innerHTML = '';
    }
    try {
        const members = await getTeam();
        document.getElementById('team').innerHTML = Handlebars.templates['team']({ members });
    } catch (e) {
        document.getElementById('team').innerHTML = '';
    }
});
