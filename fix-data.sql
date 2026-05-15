-- ================================================================
-- FIX DATA - Chạy file này trong Supabase > SQL Editor
-- Cập nhật data tiếng Việt → đúng nội dung giao diện
-- ================================================================

-- ── 1. CATEGORIES ────────────────────────────────────────────
UPDATE categories SET name = 'Products',    type = 'products' WHERE id = 1;
UPDATE categories SET name = 'About us',    type = 'aboutus'  WHERE id = 2;
UPDATE categories SET name = 'News',        type = 'news'     WHERE id = 3;
UPDATE categories SET name = 'Our Visions', type = 'visions'  WHERE id = 4;
UPDATE categories SET name = 'Our Team',    type = 'team'     WHERE id = 5;

INSERT INTO categories (id, name, type, "order") VALUES
  (18, 'Healthy Drinks',           'gallery', 1),
  (19, 'Dessert Flavors',          'gallery', 2),
  (20, 'CupCake Creations',        'gallery', 3),
  (31, 'Specialty Coffee Blends',  'blogs',   1),
  (32, 'Healthy Drinks',           'blogs',   2),
  (33, 'Gourmet CupCake Creations','blogs',   3),
  (34, 'Classic Dessert Flavors',  'blogs',   4)
ON CONFLICT (id) DO UPDATE SET
  name    = EXCLUDED.name,
  type    = EXCLUDED.type,
  "order" = EXCLUDED."order";

-- ── 2. PRODUCTS (category_id = 1) ────────────────────────────
DELETE FROM information WHERE category_id = 1;
INSERT INTO information (title, imagepath, thumbpath, summary, description, category_id) VALUES
('Coffee',    'images/icon-1.png', 'images/icon-1.png', 'Coffee energizes the mind, warms the soul, and fuels creativity daily.', '<p>Coffee is more than just a beverage; it''s a ritual that starts the day for millions around the world.</p>', 1),
('Drinks',    'images/icon-2.png', 'images/icon-2.png', 'Drinks refresh, rejuvenate, and bring people together in joyful moments.', '<p>From artisan cocktails to refreshing mocktails, our drinks menu offers something for every palate.</p>', 1),
('Cakes',     'images/icon-3.png', 'images/icon-3.png', 'Cakes sweeten celebrations, delighting taste buds with layers of joy.', '<p>Handcrafted with premium ingredients, our cakes are made for celebrations big and small.</p>', 1),
('Ice-creams','images/icon-4.png', 'images/icon-4.png', 'Ice creams cool, delight, and bring sweet joy to everyone.', '<p>Our ice cream selection features seasonal flavors, classic scoops, and innovative combinations.</p>', 1);

-- ── 3. ABOUT US (category_id = 2) ────────────────────────────
DELETE FROM information WHERE category_id = 2;
INSERT INTO information (title, imagepath, thumbpath, summary, description, category_id) VALUES
(
  'Exploring the Web1 Project: A Student''s Journey in Modern Web Development',
  'images/about_1.jpg', 'images/about-1.jpg',
  'Welcome to the Web1 project, a student''s exploration into the world of web development.',
  '<p>Welcome to the <strong>Web1</strong> project, a student''s exploration into the world of web development. This website serves as a hands-on practice platform, showcasing skills in HTML5, CSS3, JavaScript, TailwindCSS, HandlebarJS, and Web API integration.</p><p>Designed to demonstrate the practical application of these technologies, the project offers a glimpse into modern web development techniques and the process of creating dynamic, responsive websites.</p>',
  2
);

-- ── 4. NEWS (category_id = 3) ────────────────────────────────
DELETE FROM information WHERE category_id = 3;
INSERT INTO information (title, imagepath, thumbpath, summary, description, category_id, created_at) VALUES
('Coffee Enthusiasts Rejoice',  '', '', 'New Study Reveals Coffee''s Surprising Benefits for Mental Health', '<p>A new study reveals that moderate coffee consumption is associated with reduced risk of several conditions.</p>', 3, '2026-02-23T00:00:00Z'),
('Culinary Revolution',         '', '', 'AI Chefs Redefine Gourmet Dining with Innovative Dishes',         '<p>Artificial intelligence is transforming professional kitchens worldwide.</p>', 3, '2026-02-24T00:00:00Z'),
('Our Cakes',                   '', '', 'Cake Artistry Reaches New Heights with 3D-Printed Edible Masterpieces', '<p>The world of cake design has been revolutionized by 3D printing technology.</p>', 3, '2026-02-25T00:00:00Z');

-- ── 5. VISIONS (category_id = 4) ─────────────────────────────
DELETE FROM information WHERE category_id = 4;
INSERT INTO information (title, imagepath, thumbpath, summary, category_id) VALUES
('Global Flavor Innovation',    'images/vision/vision_1.jpg', 'images/vision/vision-1.jpg', 'Innovate with global flavors to create unique, exciting culinary experiences', 4),
('Crafting Elevated Beverages', 'images/vision/vision_2.jpg', 'images/vision/vision-2.jpg', 'Craft artisanal beverages with high-quality ingredients for a refined experience.', 4);

-- ── 6. TEAM (category_id = 5) ────────────────────────────────
DELETE FROM information WHERE category_id = 5;
INSERT INTO information (title, imagepath, thumbpath, summary, category_id) VALUES
('Emily Cramer',   'images/our-team/team_1.jpg', 'images/our-team/team_1.jpg', 'Elevating Tradition with Modern Elegance.', 5),
('Michael Dutton', 'images/our-team/team_2.jpg', 'images/our-team/team_2.jpg', 'Bold Flavors, Innovative Creations.',       5),
('Cristal Adams',  'images/our-team/team_3.jpg', 'images/our-team/team_3.jpg', 'Refined Dishes, Artfully Crafted.',         5),
('David Farmer',   'images/our-team/team_4.jpg', 'images/our-team/team_4.jpg', 'Fresh Flavors, Farm-to-Table Excellence.',  5);

-- ── 7. GALLERY ────────────────────────────────────────────────
DELETE FROM information WHERE category_id IN (18, 19, 20);
INSERT INTO information (title, imagepath, thumbpath, category_id) VALUES
('Lemon Cocktail',    'images/gallery/gallery-img1.jpg',  'images/gallery/gallery-thumb1.jpg',  18),
('Hibiscus Tea',      'images/gallery/gallery-img9.jpg',  'images/gallery/gallery-thumb9.jpg',  18),
('Strawberry Drink',  'images/gallery/gallery-img10.jpg', 'images/gallery/gallery-thumb10.jpg', 18),
('Cheesecake',        'images/gallery/gallery-img2.jpg',  'images/gallery/gallery-thumb2.jpg',  19),
('Cookies',           'images/gallery/gallery-img7.jpg',  'images/gallery/gallery-thumb7.jpg',  19),
('Donuts',            'images/gallery/gallery-img8.jpg',  'images/gallery/gallery-thumb8.jpg',  19),
('Rainbow Cupcakes',  'images/gallery/gallery-img3.jpg',  'images/gallery/gallery-thumb3.jpg',  20),
('Choco Cupcakes',    'images/gallery/gallery-img4.jpg',  'images/gallery/gallery-thumb4.jpg',  20),
('Colorful Cupcakes', 'images/gallery/gallery-img5.jpg',  'images/gallery/gallery-thumb5.jpg',  20),
('Classic Cupcakes',  'images/gallery/gallery-img6.jpg',  'images/gallery/gallery-thumb6.jpg',  20);

-- ── 8. BLOGS ─────────────────────────────────────────────────
DELETE FROM information WHERE category_id IN (31, 32, 33, 34);
INSERT INTO information (title, imagepath, thumbpath, summary, description, category_id, created_at) VALUES
(
  'Celebrating with Style: The Ultimate Guide to Party Cakes',
  'images/blog/blog-img8.jpg', 'images/blog/blog-thumb8.jpg',
  'A party cake is more than just a dessert; it''s the centerpiece of celebration, bringing a touch of joy and festivity to any occasion.',
  '<p>A party cake is more than just a dessert; it''s the centerpiece of celebration, bringing a touch of joy and festivity to any occasion. Whether you''re hosting a birthday bash, an anniversary party, or a special gathering, the perfect party cake can make your event truly memorable. In this blog, we''ll explore how to create an impressive party cake from scratch, including tips for choosing the right flavors, decorating with flair, and making sure your cake stands out as the star of the party.</p>',
  34, '2026-02-25T00:00:00Z'
),
(
  'Almond Dessert Delights: Indulge in Nutty Sweetness',
  'images/blog/blog-img7.jpg', 'images/blog/blog-thumb7.jpg',
  'Almond desserts are a delightful treat that combines the rich, nutty flavor of almonds with the sweetness of various confections.',
  '<p>Almond desserts are a delightful treat that combines the rich, nutty flavor of almonds with the sweetness of various confections. Whether you''re a fan of classic almond cakes, elegant pastries, or refreshing almond-based puddings, there''s an almond dessert to suit every palate.</p>',
  34, '2026-02-22T00:00:00Z'
),
(
  'The Delightful Allure of Strawberry Cake',
  'images/blog/blog-img6.jpg', 'images/blog/blog-thumb6.jpg',
  'Strawberry cake combines the sweet, tangy flavor of fresh strawberries with a moist, fluffy cake base.',
  '<p>Strawberry cake is a classic dessert that never fails to impress with its vibrant color and delightful flavor.</p>',
  34, '2026-02-20T00:00:00Z'
),
(
  'The Perfect Pairing: Coffee and Cheesecake',
  'images/blog/blog-img2.jpg', 'images/blog/blog-thumb2.jpg',
  'Discover the magic of pairing a rich cup of coffee with a creamy, indulgent cheesecake.',
  '<p>Coffee and cheesecake are a match made in culinary heaven. The bold, bitter notes of a well-brewed coffee perfectly complement the rich, sweet creaminess of cheesecake.</p>',
  34, '2026-02-18T00:00:00Z'
),
(
  'Rainbow Cupcakes: A Colorful Delight for Any Celebration',
  'images/blog/blog-img3.jpg', 'images/blog/blog-thumb3.jpg',
  'Rainbow cupcakes bring a burst of color and joy to any event, making them the perfect treat for celebrations.',
  '<p>Rainbow cupcakes are a feast for the eyes and the palate. Each vibrant layer represents a different flavor, creating a multi-sensory experience.</p>',
  33, '2026-02-22T00:00:00Z'
),
(
  'Decadent Delight: The Ultimate Guide to Chocolate Cupcakes',
  'images/blog/blog-img5.jpg', 'images/blog/blog-thumb5.jpg',
  'Dive into the world of chocolate cupcakes, where rich, decadent flavors meet creative decorations.',
  '<p>Chocolate cupcakes are the ultimate indulgence. With their moist, fudgy centers and silky frosting, they''re impossible to resist.</p>',
  33, '2026-02-20T00:00:00Z'
),
(
  'Discover the Magic of Hibiscus Tea',
  'images/blog/blog-img3.jpg', 'images/blog/blog-thumb3.jpg',
  'Hibiscus tea is a vibrant, flavorful drink with numerous health benefits that make it a perfect addition to your diet.',
  '<p>Hibiscus tea, with its striking crimson color and tangy flavor, is one of the most popular herbal teas worldwide.</p>',
  32, '2026-02-15T00:00:00Z'
),
(
  'The Delightful Allure of Strawberry Drinks',
  'images/blog/blog-img4.jpg', 'images/blog/blog-thumb4.jpg',
  'Strawberry drinks offer a refreshing, sweet taste that captures the essence of summer in every sip.',
  '<p>Whether blended into smoothies, shaken into cocktails, or pressed into lemonades, strawberry drinks are beloved for their bright, refreshing flavor.</p>',
  32, '2026-02-10T00:00:00Z'
),
(
  'The Magic of Coffee: A Journey Through Aroma and Flavor',
  'images/blog/blog-img1.jpg', 'images/blog/blog-thumb1.jpg',
  'Coffee is more than just a drink; it''s an experience that engages all the senses, from the rich aroma to the bold flavor.',
  '<p>From the moment you grind the beans to the first sip of your morning brew, coffee engages every sense. Learn about the different roast profiles and brewing methods.</p>',
  31, '2026-02-08T00:00:00Z'
);

-- ── 9. TESTIMONIALS ───────────────────────────────────────────
-- Xóa data cũ và thêm data mới (bỏ author_id nếu không có users)
DELETE FROM testimonials;
INSERT INTO testimonials (message) VALUES
('I''ve never experienced anything like the dishes from this new culinary trend. The fusion of global flavors creates a symphony of tastes that are both surprising and delightful. Each bite tells a story of cultural exploration and creativity, making every meal an unforgettable adventure. This innovative approach to cooking has truly broadened my culinary horizons.'),
('The artisanal beverages I''ve tried recently have completely transformed my drinking experience. The attention to detail and quality of ingredients is evident in every sip. From the rich complexity of a handcrafted cocktail to the subtle nuances of a premium coffee, these drinks are a testament to the art of beverage crafting. It''s clear that each drink is made with passion and expertise.'),
('The combination of global flavors and elevated beverages has made dining out an exciting journey. The innovative dishes bring together diverse culinary traditions in a way that feels both adventurous and accessible. Meanwhile, the expertly crafted drinks perfectly complement these meals, adding an extra layer of sophistication and enjoyment.');
