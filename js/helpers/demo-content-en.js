/**
 * Khi Supabase vẫn là bản seed tiếng Việt (SQL mẫu), map sang nội dung tiếng Anh
 * giống demo giao diện. Đổi dữ liệu thật trên DB thì các điều kiện không khớp → giữ DB.
 */
(function () {
    function isProductSeed(items) {
        return items && items.length && items[0].title && String(items[0].title).includes('Sản phẩm');
    }

    window.demoEnrichProducts = function (items) {
        if (!isProductSeed(items)) return items;
        const copy = [
            { title: 'Coffee', summary: 'Rich aroma and smooth blends for every moment of your day.', imagepath: 'images/icon-1.png' },
            { title: 'Drinks', summary: 'Signature cocktails and refreshers crafted for balance and flavor.', imagepath: 'images/icon-2.png' },
            { title: 'Cakes', summary: 'Celebration-worthy layers, frostings, and finishes baked fresh.', imagepath: 'images/icon-3.png' },
            { title: 'Ice-creams', summary: 'Creamy classics and seasonal scoops with thoughtful toppings.', imagepath: 'images/icon-4.png' },
        ];
        return copy.map((row, i) => ({
            ...items[Math.min(i, items.length - 1)],
            ...row,
            id: items[Math.min(i, items.length - 1)].id,
        }));
    };

    function isNewsSeed(items) {
        if (!items || !items.length) return false;
        return items.some((n) => {
            const t = (n.title || '');
            return t.includes('Tin mở') || t.includes('Tin thứ') || t.includes('Tin ');
        });
    }

    window.demoEnrichNews = function (items) {
        if (!isNewsSeed(items)) return items;
        const ref = [
            { title: 'Coffee Enthusiasts Rejoice', summary: 'Discover seasonal blends, brewing tips, and stories from our community of coffee lovers.' },
            { title: 'Culinary Revolution', summary: 'From farm to table, we highlight techniques and flavors shaping the next generation of dining.' },
            { title: 'Our Cakes', summary: 'Layer cakes, cupcakes, and pastries made for sharing—perfect for birthdays and everyday treats.' },
        ];
        return items.map((n, i) => ({
            ...n,
            ...(ref[i] || ref[ref.length - 1]),
        }));
    };

    window.demoEnrichBlogCategories = function (cats) {
        if (!cats || !cats.length) return cats;
        const map = {
            'Công nghệ': 'Classic Dessert Flavors',
            'Đời sống': 'Healthy Drinks',
            'Thiên nhiên': 'Healthy Drinks',
            'Đô thị': 'Dessert Flavors',
        };
        return cats.map((c) => ({ ...c, name: map[c.name] || c.name }));
    };

    window.demoEnrichGalleryCategories = function (cats) {
        return window.demoEnrichBlogCategories(cats);
    };

    window.demoEnrichGalleryItems = function (items) {
        if (!items || !items.length) return items;
        const mapTitle = (t) => {
            if (!t) return t;
            if (t.includes('Ảnh rừng')) return 'Nature gallery';
            if (t.includes('Ảnh biển')) return 'Coastal gallery';
            if (t.includes('Phố đêm')) return 'Urban night';
            return t;
        };
        return items.map((row) => ({ ...row, title: mapTitle(row.title) }));
    };

    function blogSeedKey(row) {
        const t = (row.title || '').trim();
        if (t.includes('Bài blog đầu')) return 'party';
        if (t.includes('Bài blog đời') || t.includes('đời sống')) return 'almond';
        return null;
    }

    window.demoEnrichBlogRows = function (blogs) {
        if (!blogs || !blogs.length) return blogs;
        const party = {
            title: 'Celebrating with Style: The Ultimate Guide to Party Cakes',
            summary: 'Plan unforgettable gatherings with show-stopping cakes—from flavor pairings to frosting finishes that photograph beautifully.',
        };
        const almond = {
            title: 'Almond Dessert Delights: Indulge in Nutty Sweetness',
            summary: 'Explore almond-forward pastries and plated desserts that balance crunch, cream, and subtle floral notes.',
        };
        const catMap = { 'Công nghệ': 'Classic Dessert Flavors', 'Đời sống': 'Healthy Drinks' };
        return blogs.map((b) => {
            const k = blogSeedKey(b);
            let row = { ...b };
            if (k === 'party') row = { ...row, ...party };
            else if (k === 'almond') row = { ...row, ...almond };
            const cn = row.categories && row.categories.name;
            if (cn && catMap[cn]) {
                row = { ...row, categories: { ...(row.categories || {}), name: catMap[cn] } };
            }
            return row;
        });
    };

    window.demoEnrichBlogDetail = function (blog) {
        if (!blog) return blog;
        const k = blogSeedKey(blog);
        const party = {
            title: 'Celebrating with Style: The Ultimate Guide to Party Cakes',
            summary: 'Plan unforgettable gatherings with show-stopping cakes—from flavor pairings to frosting finishes that photograph beautifully.',
            description:
                '<p>Whether you are hosting a birthday, graduation, or office celebration, the right cake sets the tone. This guide walks through choosing flavors, sizing tiers for your guest count, and styling toppings that hold up in warm rooms.</p><p>We also cover timeline tips so buttercream stays smooth and fondant accents stay crisp until the first slice.</p>',
            thumbpath: blog.thumbpath || 'images/blog/blog-1.jpg',
            imagepath: blog.imagepath || 'images/blog/blog-1.jpg',
        };
        const almond = {
            title: 'Almond Dessert Delights: Indulge in Nutty Sweetness',
            summary: 'Explore almond-forward pastries and plated desserts that balance crunch, cream, and subtle floral notes.',
            description:
                '<p>Almond meal, paste, and toasted slices each bring a different texture. Learn how to layer them in financiers, frangipane tarts, and modern entremets without overpowering delicate fruit.</p><p>Pairing suggestions include stone fruit, citrus, and milk chocolate with restrained sweetness.</p>',
            thumbpath: blog.thumbpath || 'images/blog/blog-2.jpg',
            imagepath: blog.imagepath || 'images/blog/blog-2.jpg',
        };
        let out = blog;
        if (k === 'party') out = { ...blog, ...party };
        else if (k === 'almond') out = { ...blog, ...almond };
        const catName = (out.categories && out.categories.name) || '';
        const catMap = { 'Công nghệ': 'Classic Dessert Flavors', 'Đời sống': 'Healthy Drinks' };
        if (catMap[catName]) {
            out = { ...out, categories: { ...(out.categories || {}), name: catMap[catName] } };
        }
        return out;
    };

    window.demoEnrichAbout = function (about) {
        if (!about) return about;
        const desc = (about.description || '').toLowerCase();
        const isSeed =
            (about.title && about.title.includes('Về chúng')) ||
            (about.summary && about.summary.includes('Giới thiệu công ty')) ||
            (desc.includes('supabase') && desc.includes('demo'));
        if (!isSeed) return about;
        return {
            ...about,
            imagepath: about.imagepath || 'images/about_1.jpg',
            title: 'Exploring the Web1 Project: A Student\'s Journey in Modern Web Development',
            summary:
                'Our mission is to showcase responsive layouts, reusable templates, and API-driven content in a cohesive student project.',
            description:
                '<p>Welcome to <strong>Web1</strong>, a project that explores modern web development through <strong>HTML5, CSS3, JavaScript, TailwindCSS, HandlebarJS, and Web API integration</strong>. From structured markup to interactive UI patterns, each section demonstrates how the client talks to Supabase for authentication, editorial content, and user-generated features.</p>',
        };
    };

    window.demoEnrichVisions = function (items) {
        if (!items || !items.length) return items;
        const t0 = (items[0].title || '').trim();
        const s0 = items[0].summary || '';
        const looksSeed =
            items.length === 1 &&
            (t0 === 'Tầm nhìn' || s0.includes('Hướng tới chất lượng') || s0.includes('trải nghiệm người dùng'));
        if (!looksSeed) return items;
        return [
            {
                title: 'Global Flavor Innovation',
                summary:
                    'We reimagine classics with unexpected ingredients and bold presentation—so every visit feels both familiar and new.',
                imagepath: 'images/vision/vision_1.jpg',
            },
            {
                title: 'Crafting Elevated Beverages',
                summary:
                    'Small batches, precise technique, and seasonal produce guide our bar program and pairing philosophy.',
                imagepath: 'images/vision/vision_2.jpg',
            },
        ];
    };

    window.demoEnrichTeam = function (members) {
        if (!members || !members.length) return members;
        const seed = members.every((m) => (m.title || '').startsWith('Thành viên'));
        if (!seed) return members;
        const ref = [
            { title: 'Emily Cramer', summary: 'Elevating Tradition with Modern Elegance.', thumbpath: 'images/our-team/team-1.jpg' },
            { title: 'Michael Dutton', summary: 'Bold Flavors, Innovative Creations.', thumbpath: 'images/our-team/team-2.jpg' },
            { title: 'Cristal Adams', summary: 'Refined Dishes, Artfully Crafted.', thumbpath: 'images/our-team/team-3.jpg' },
            { title: 'David Farmer', summary: 'Fresh Flavors, Farm-to-Table Excellence.', thumbpath: 'images/our-team/team-4.jpg' },
        ];
        return members.map((m, i) => ({ ...m, ...ref[i % ref.length] }));
    };
})();
