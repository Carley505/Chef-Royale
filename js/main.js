document.addEventListener('DOMContentLoaded', () => {

  // --- 1. STICKY HEADER & SCROLL BEHAVIOR ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  // --- 2. MOBILE NAVIGATION DRAWER ---
  const hamburger = document.querySelector('.hamburger');
  const navDrawer = document.querySelector('.mobile-nav-drawer');
  const navOverlay = document.querySelector('.mobile-nav-overlay');
  const drawerLinks = document.querySelectorAll('.mobile-nav-drawer .nav-link, .mobile-nav-drawer .btn');

  function toggleMenu() {
    const isOpen = navDrawer.classList.contains('open');
    const spans = hamburger.querySelectorAll('span');
    if (!isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
      navDrawer.classList.add('open');
      navOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
      navDrawer.classList.remove('open');
      navOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  hamburger.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', toggleMenu);
  drawerLinks.forEach(link => link.addEventListener('click', toggleMenu));

  // --- 3. EVENT INQUIRY WHATSAPP GENERATOR ---
  const eventForm = document.getElementById('eventInquiryForm');
  if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('eventName').value.trim();
      const occasion = document.getElementById('eventOccasion').value;
      const guests = document.getElementById('eventGuests').value.trim();
      const date = document.getElementById('eventDate').value;
      const message = `Hi Chef Royale, I'd like to inquire about booking catering/events services 👑\n\n` +
                      `Name: ${name}\nOccasion: ${occasion}\nGuest Count: ${guests}\nPreferred Date: ${date}`;
      window.open(`https://wa.me/254722736345?text=${encodeURIComponent(message)}`, '_blank');
    });
  }

  // --- 4. MENU CATEGORIES ---
  const categories = [
    { id: 'english-breakfast', emoji: '🍳', label: 'English Breakfast' },
    { id: 'swahili-breakfast', emoji: '🥘', label: 'Swahili Breakfast' },
    { id: 'breakfast-specials', emoji: '⭐', label: 'Breakfast Specials' },
    { id: 'breakfast-combos', emoji: '🍱', label: 'Breakfast Combos' },
    { id: 'salads', emoji: '🥗', label: 'Salads' },
    { id: 'sandwiches', emoji: '🥙', label: 'Sandwiches' },
    { id: 'burgers', emoji: '🍔', label: 'Burgers' },
    { id: 'pizza', emoji: '🍕', label: 'Pizza' },
    { id: 'rice', emoji: '🍚', label: 'Rice Dishes' },
    { id: 'coastal', emoji: '🌴', label: 'Coastal Dishes' },
    { id: 'curries', emoji: '🍛', label: 'Curries' },
    { id: 'pasta', emoji: '🍝', label: 'Pasta' },
    { id: 'seafood', emoji: '🦐', label: 'Seafood' },
    { id: 'mains', emoji: '🍽️', label: 'Mains' },
    { id: 'vegetarian', emoji: '🥦', label: 'Vegetarian' },
    { id: 'desserts', emoji: '🍰', label: 'Desserts & Cakes' },
    { id: 'beverages', emoji: '☕', label: 'Beverages' },
    { id: 'kids', emoji: '👦', label: 'Kids Menu' },
  ];

  // --- 5. FULL MENU DATA ---
  const IMG = {
    hero:  'assets/images/hero-bg.jpg',
    bir:   'assets/images/gallery-2.jpg',
    gall1: 'assets/images/gallery-1.jpg',
    gall3: 'assets/images/gallery-3.jpg',
    vip:   'assets/images/gallery-4.jpg',
  };

  const menuData = [
    // ── English Breakfast ──
    { id:'eb-1', category:'english-breakfast', name:'Plain Omelette', price:150, desc:'Fluffy, farm-fresh eggs cooked to perfection.', image:'assets/images/plain-omelette.jpg' },
    { id:'eb-2', category:'english-breakfast', name:'Spanish Omelette', price:200, desc:'Choose your toppings: tomato, onions, bell peppers, green chilli.', image:'assets/images/spanish-omelette.jpg' },
    { id:'eb-3', category:'english-breakfast', name:'Boiled Egg', price:100, desc:'2 boiled eggs, perfect with salt and pepper.', image:'assets/images/boiled-eggs.jpg' },
    { id:'eb-4', category:'english-breakfast', name:'Scramble Eggs', price:200, desc:'Choose your toppings: tomato, onions, bell peppers, green chilli.', image:'assets/images/scramble-eggs.jpg' },
    { id:'eb-5', category:'english-breakfast', name:'Chefroyale Swiss Roll', price:100, desc:'A classic Swiss Roll: light sponge cake rolled with creamy filling.', image:'assets/images/swiss-roll.jpg' },
    { id:'eb-6', category:'english-breakfast', name:'Meat Pie', price:150, desc:'A savory pastry filled with minced meat, chopped vegetables and seasonings. Flaky and satisfying!', image:'assets/images/meat-pie.jpg' },
    { id:'eb-7', category:'english-breakfast', name:'Chicken Pie', price:150, desc:'A savory pastry filled with chicken, chopped vegetables and seasonings. Flaky and satisfying!', image:'assets/images/chicken-pie.jpg' },
    { id:'eb-8', category:'english-breakfast', name:'Baked Beans', price:300, desc:'Served with 2 toast bread.', image:'assets/images/baked-beans.jpg' },
    { id:'eb-9', category:'english-breakfast', name:'Diced Roasted Potatoes', price:300, desc:'Diced roasted potatoes topped with aromatic spices.', image:'assets/images/diced-roasted-potatoes.jpg' },
    { id:'eb-10', category:'english-breakfast', name:'Sausages (2 Pieces)', price:150, desc:'Lightly shallow-fried beef sausages.', image:'assets/images/sausages-(2-pieces).jpg' },
    { id:'eb-11', category:'english-breakfast', name:'Crepe Pancake', price:700, desc:'Soft, paper-thin pancakes served with fresh fruit, chocolate syrup or honey.', image:'assets/images/crepe-pancake.jpg' },

    // ── Swahili Breakfast ──
    { id:'sb-1', category:'swahili-breakfast', name:'Viazi Vya Karai (3 Pcs)', price:120, desc:'Fried potato stuffed with a chilli paste, covered in chickpea batter fried till golden, with chutney.', image:'assets/images/viazi-vya-karai-(3-pcs).jpg' },
    { id:'sb-2', category:'swahili-breakfast', name:'Maru Bajia with Chutney', price:350, desc:'Sliced potatoes & onions coated in herbal chickpea batter fried till golden.', image:'assets/images/maru-bajia-with-chutney.jpg' },
    { id:'sb-3', category:'swahili-breakfast', name:'Beef Samosa', price:70, desc:'Crispy pastry pockets filled with beef mince meat bursting with flavor. Served with lemon wedges.', image:'assets/images/beef-samosa.jpg' },
    { id:'sb-4', category:'swahili-breakfast', name:'Stick Kebab', price:80, desc:'Juicy minced beef mixed with herbs covered in vermicelli fried to perfection.', image:'assets/images/stick-kebab.jpg' },
    { id:'sb-5', category:'swahili-breakfast', name:'Black Kebab', price:100, desc:'Minced beef blended with aromatic spices, fried to a crisp perfection.', image:'assets/images/black-kebab.jpg' },
    { id:'sb-6', category:'swahili-breakfast', name:'Bajia (3 Pieces)', price:120, desc:'Crispy filled roll of lentils. Fried to perfection!', image:'assets/images/bajia-(3-pieces).jpg' },
    { id:'sb-7', category:'swahili-breakfast', name:'Chicken Cone', price:80, desc:'Succulent, seasoned chicken nestled in a crispy, savory cone for a handheld delight.', image:'assets/images/chicken-cone.jpg' },
    { id:'sb-8', category:'swahili-breakfast', name:'Spring Roll (Chicken/Veg)', price:70, desc:'Choose your filling, chicken or veg, crispy pastry rolls.', image:'assets/images/spring-roll-(ChickenVeg).jpg' },
    { id:'sb-9', category:'swahili-breakfast', name:'Vegetable Samosa', price:60, desc:'Crispy pastry pockets filled with savoury mixed vegetable fillings.', image:'assets/images/vegetable-samosa.jpg' },
    { id:'sb-10', category:'swahili-breakfast', name:'Chicken Samosa', price:80, desc:'Crispy pastry pockets filled with spiced chicken fillings.', image:'assets/images/chicken-samosa.jpg' },
    { id:'sb-11', category:'swahili-breakfast', name:'Mahamri (3 Pieces)', price:150, desc:'Flaky swahili flat bread.', image:IMG.bir },
    { id:'sb-12', category:'swahili-breakfast', name:'ChaPati', price:200, desc:'Sweet & triangular fluffy fried swahili bread.', image:'assets/images/chapati.jpg' },
    { id:'sb-13', category:'swahili-breakfast', name:'Mbaazi', price:300, desc:'Pigeon beans soaked in coconut cream and light spices.', image:'assets/images/mbaazi.jpg' },

    // ── Breakfast Specials ──
    { id:'bsp-1', category:'breakfast-specials', name:'Maini (Liver)', price:1000, desc:'Liver pan-seared to perfection, lightly seasoned with caramelized onions. Served with 1 chapati & a bottle of water.', image:'assets/images/maini-(liver).jpg' },
    { id:'bsp-2', category:'breakfast-specials', name:'Mutton Soup', price:600, desc:'Slow-simmered tender mutton enriched with aromatic herbs and fresh vegetables. Served with 2 toast or 1 chapati.', image:'assets/images/mutton-soup.jpg' },

    // ── Breakfast Combos ──
    { id:'bc-1', category:'breakfast-combos', name:'Swahili Breakfast Combo', price:2500, desc:'Fried liver, 2 portions of soup, 2 chapatis, 2 kebabs, 2 sambusas, 4 viazi karai, 2 African teas & 2 fresh juices.', image:'assets/images/swahili-breakfast-combo.jpg' },
    { id:'bc-2', category:'breakfast-combos', name:'English Breakfast Combo', price:2000, desc:'2 toast bread, 1 baked beans, 1 diced potatoes, 2 sausages, 2 choices of eggs, 1 fruit salad, 1 juice & 1 tea or coffee.', image:'assets/images/english-breakfast-combo.jpg' },

    // ── Salads ──
    { id:'sal-1', category:'salads', name:'Green Salad', price:400, desc:'Crisp mixed greens tossed in a light, tangy vinaigrette.', image:'assets/images/green-salad.jpg' },
    { id:'sal-2', category:'salads', name:'Chicken Salad', price:700, desc:'Tender grilled chicken on fresh greens, finished with a light flavorful dressing.', image:'assets/images/chicken-salad.jpg' },

    // ── Sandwiches ──
    { id:'sw-1', category:'sandwiches', name:'Royale Shawarma', price:650, desc:'Juicy grilled peri peri chicken, lettuce, special sauces, wrapped around a pita. Served with fries.', image:IMG.hero },
    { id:'sw-2', category:'sandwiches', name:'Smoky Barbecue', price:1200, desc:'Grilled chicken with smoky barbecue sauce and lettuce. Served with fries.', image:IMG.hero },
    { id:'sw-3', category:'sandwiches', name:'Peri Peri Chicken Sandwich', price:1200, desc:'Charcoal grilled periperi chicken with lettuce and creamy mayo. Served with fries.', image:IMG.hero },
    { id:'sw-4', category:'sandwiches', name:'Club Sandwich', price:1200, desc:'Chicken, cucumber, lettuce and cocktail sauce. Served with fries.', image:IMG.hero },
    { id:'sw-5', category:'sandwiches', name:'Smoky Beef Sandwich', price:1200, desc:'Tender beef with smoky barbecue sauce and caramalised onions. Served with fries.', image:IMG.hero },
    { id:'sw-6', category:'sandwiches', name:'Tuna Sandwich', price:1200, desc:'Creamy tuna with cucumber, lettuce and mayo. Served with fries.', image:IMG.hero },
    { id:'sw-7', category:'sandwiches', name:'Boiled Beef Sandwich', price:1200, desc:'Seasoned boiled beef with fresh vegetables and special sauce. Served with fries.', image:IMG.hero },
    { id:'sw-8', category:'sandwiches', name:'Royal Chicken Sandwich', price:1200, desc:'Spicy chicken with hot sauce. Served with fries.', image:IMG.hero },

    // ── Burgers ──
    { id:'bg-1', category:'burgers', name:'Royale Burger', price:1200, desc:'Premium beef patty, topped with lettuce, tomato, cheese, pickles, caramelised onions, special royale sauce. Served with fries.', image:'assets/images/royale-burger.jpg' },
    { id:'bg-2', category:'burgers', name:'Classic Beef Burger', price:1200, desc:'Juicy beef patty topped with cheese, lettuce, tomato, onions and special sauces. Served with fries.', image:'assets/images/classic-beef-burger.jpg' },
    { id:'bg-3', category:'burgers', name:'Dynamite Beef Burger 🌶️', price:1200, desc:'Spicy beef burger, topped with lettuce, tomato, pickles, cheese and hot sauce. Served with fries!', image:'assets/images/dynamite-beef-burger.jpg' },
    { id:'bg-4', category:'burgers', name:'Double Beef Burger', price:1200, desc:'Double juicy beef patties topped with cheese, lettuce, special sauce, all on a soft bun. Served with fries!', image:'assets/images/double-beef-burger.jpg' },
    { id:'bg-5', category:'burgers', name:'Veggie Burger', price:800, desc:'A delicious patty made from fresh vegetables, topped with lettuce, tomato, pickles, and mayo. Served with fries!', image:'assets/images/veggie-burger.jpg' },
    { id:'bg-6', category:'burgers', name:'Crispy Chicken Burger', price:1200, desc:'Tender crispy chicken fillet fried to perfection, topped with lettuce, tomato and our special sauce. Served with fries!', image:'assets/images/crispy-chicken-burger.jpg' },

    // ── Pizza ──
    { id:'pz-1', category:'pizza', name:'Royale Hawaiian', price:1400, desc:'A classic combination of chicken, pineapple, and gooey mozzarella cheese on a golden crust.', image:'assets/images/royale-hawaiian-pizza.jpg' },
    { id:'pz-2', category:'pizza', name:'Margherita', price:1000, desc:'A classic blend of fresh tomatoes, basil, and creamy mozzarella on a thin, crispy crust.', image:'assets/images/margherita-pizza.jpg' },
    { id:'pz-3', category:'pizza', name:'Peri-Peri 🌶️', price:1200, desc:'Grilled chicken, bell peppers, onions, and spicy peri peri sauce on our classic crust.', image:'assets/images/peri-peri-pizza.jpg' },
    { id:'pz-4', category:'pizza', name:'Royale Supreme', price:1400, desc:'Loaded with savory minced beef, black olives, fresh vegetables, melted cheese, and zesty sauce.', image:'assets/images/royale-supreme-pizza.jpg' },
    { id:'pz-5', category:'pizza', name:'Tuna Melt Pizza', price:1300, desc:'Blend of flaky tuna, creamy melted cheese, and tangy tomato sauce on our crispy crust.', image:'assets/images/tuna-melt-pizza.jpg' },
    { id:'pz-6', category:'pizza', name:'Prawns Supreme', price:1500, desc:'Loaded with juicy prawns, fresh veggies, and savory sauce on our delicious crust.', image:'assets/images/prawns-supreme-pizza.jpg' },
    { id:'pz-7', category:'pizza', name:'Veggie Pizza', price:1100, desc:'Packed with a medley of fresh vegetables, savory sauce, and melted cheese on our classic crust.', image:'assets/images/veggie-pizza.jpg' },
    { id:'pz-8', category:'pizza', name:'Beef Lover', price:1200, desc:'Tender slices of savory steak, melted cheese, and a tangy sauce atop our signature crust.', image:'assets/images/beef-lover-pizza.jpg' },
    { id:'pz-9', category:'pizza', name:'Pizza Platter (Sharing)', price:2500, desc:'A pizza of your choice, double fries and 4 peri peri wings. Enjoy with friends!', image:'assets/images/pizza-platter-(sharing).jpg' },

    // ── Rice Dishes ──
    { id:'rd-1', category:'rice', name:'Wali Wa Kitungu ⭐', price:850, desc:'Aromatic rice, topped with raisins, cashews, onions and served with chicken and pickles.', image:IMG.bir },
    { id:'rd-2', category:'rice', name:'Beef Biryani ⭐', price:1000, desc:'Traditional flavourful rice, blend of swahili and indian spices, served with beef, pickles & a banana.', image:IMG.bir },
    { id:'rd-3', category:'rice', name:'Beef Pilau (Friday Special)', price:850, desc:'A comforting lightly spiced rice dish, served with beef and pickles.', image:IMG.bir },
    { id:'rd-4', category:'rice', name:'Mandhi (Pre-order, min 5 ptn)', price:1200, desc:'Aromatic basmati rice infused with traditional spices and served with tender flavorful meat. A Middle Eastern classic.', image:IMG.bir },
    { id:'rd-5', category:'rice', name:'Vegetable Rice', price:300, desc:'Plain white rice, with vegetables.', image:IMG.bir },
    { id:'rd-6', category:'rice', name:'Plain Rice', price:250, desc:'Plain basmati rice.', image:IMG.bir },
    { id:'rd-7', category:'rice', name:'Chinese Rice', price:400, desc:'Oriental chinese rice with chicken and vegetables.', image:IMG.bir },
    { id:'rd-8', category:'rice', name:'Coconut Rice', price:300, desc:'An aromatic coconut flavored rice.', image:IMG.bir },

    // ── Coastal Dishes ──
    { id:'cd-1', category:'coastal', name:'A Kenyan Fusion', price:2000, desc:'Ugali or rice, greens, kuku choma or nyama choma, kachumbari, a bowl of curry.', image:IMG.gall1 },
    { id:'cd-2', category:'coastal', name:'Swahili Fried Beef', price:1300, desc:'Tender beef sautéed in fried onions. Served with coconut rice, spinach or kachumbari.', image:IMG.gall1 },
    { id:'cd-3', category:'coastal', name:'Swahili Fried Mutton', price:1500, desc:'Tender mutton sautéed in fried onions. Served with coconut rice, spinach or kachumbari.', image:IMG.gall1 },
    { id:'cd-4', category:'coastal', name:'Mboga / Mchicha (Plain)', price:250, desc:'Spinach or mchicha cooked plain style.', image:IMG.gall1 },
    { id:'cd-5', category:'coastal', name:'Mboga / Mchicha (Coconut)', price:300, desc:'Spinach or mchicha cooked in coconut cream.', image:IMG.gall1 },
    { id:'cd-6', category:'coastal', name:'Mboga / Mchicha (Cream)', price:300, desc:'Spinach or mchicha cooked in cream sauce.', image:IMG.gall1 },

    // ── Curries ──
    { id:'cu-1', category:'curries', name:'Creamy Coastal Fish Curry', price:1500, desc:'Fresh fish cooked in coconut, served with plain rice and greens.', image:IMG.bir },
    { id:'cu-2', category:'curries', name:'Prawn Curry', price:2700, desc:'Fresh spicy prawns cooked in a coconut gravy served with coconut rice and steamed vegetables.', image:IMG.bir },
    { id:'cu-3', category:'curries', name:'Butter Chicken Masala', price:1200, desc:'Boneless chicken cubes cooked in a spicy creamy sauce. Served with coconut rice or naan bread.', image:IMG.bir },
    { id:'cu-4', category:'curries', name:'Royal Prawn Masala 🌶️', price:2500, desc:'Signature dish. Queen prawns deliciously cooked in a spicy fusion bursting with flavor. Served with rice or naan bread.', image:IMG.bir },

    // ── Pasta ──
    { id:'pa-1', category:'pasta', name:'Chefroyale Classic Bolognese', price:1500, desc:'Spaghetti tossed in a rich, slow-simmered minced beef and tomato sauce, finished with Parmesan cheese and fresh herbs.', image:IMG.gall3 },
    { id:'pa-2', category:'pasta', name:'Royale Alfredo', price:1650, desc:'Penne pasta coated in a creamy Parmesan Alfredo sauce, blended with garlic, butter, and herbs for a smooth, indulgent finish.', image:IMG.gall3 },
    { id:'pa-3', category:'pasta', name:'Coastal Seafood Pasta', price:2000, desc:'Penne or Spaghetti pasta tossed with prawns or calamari, in a creamy coastal garlic sauce, finished with fresh herbs and Parmesan.', image:IMG.gall3 },

    // ── Seafood ──
    { id:'sf-1', category:'seafood', name:'Fish (Fried/Choma)', price:1250, desc:'Fresh fish from our coast, perfectly seasoned and fried/grilled. Served with ugali and kachumbari.', image:IMG.hero },
    { id:'sf-2', category:'seafood', name:'Samaki Wa KuPaka (Preorder)', price:2500, desc:'Fresh fish from our coast, perfectly seasoned and grilled, coated in coconut. Served with fries and salad.', image:IMG.hero },
    { id:'sf-3', category:'seafood', name:'Fish & Chips', price:1500, desc:'Fresh fish fillet fried in batter or grilled, served with chips and a dip.', image:IMG.hero },
    { id:'sf-4', category:'seafood', name:'Sizzling Prawns 🌶️', price:1500, desc:'Fresh spiced prawns served hot and sizzling. Bursting with flavor!', image:IMG.hero },
    { id:'sf-5', category:'seafood', name:'Seafood Platter', price:6500, desc:'A mix of grilled seafood — perfectly marinated prawns, calamari, octopus and fish. Served with fries, rice and sweet corn.', image:IMG.hero },

    // ── Mains ──
    { id:'mn-1', category:'mains', name:'Fully Loaded Fries (Chicken Wings) 🌶️', price:1200, desc:'Loaded fries paired with 5 juicy chicken wings, salad & special sauces. Portion for two.', image:IMG.hero },
    { id:'mn-2', category:'mains', name:'Fully Loaded Fries (Beef Skewers) 🌶️', price:1200, desc:'Loaded fries crowned with 5 juicy beef skewers, salad & special sauces. Portion for two.', image:IMG.hero },
    { id:'mn-3', category:'mains', name:'Chefroyale Masala Chips', price:450, desc:'Signature masala chips: saucy wedges, flavorful, and irresistible.', image:IMG.hero },
    { id:'mn-4', category:'mains', name:'Beef Skewers (3 Pieces)', price:550, desc:'Tender pieces of beef threaded onto skewers and cooked to perfection.', image:IMG.hero },
    { id:'mn-5', category:'mains', name:'Sheesh Kebab (3 Pieces)', price:550, desc:'Seasoned meat mixed with aromatic spices and herbs. Perfectly grilled and rich in flavor.', image:IMG.hero },
    { id:'mn-6', category:'mains', name:'Steak & Mash Medley', price:1500, desc:'Sliced steak sauteed until tender, seasoned with salt and pepper. Served with mash potatoes, steamed veges and mushroom or barbecue sauce.', image:IMG.hero },
    { id:'mn-7', category:'mains', name:'Lambchops (3 Pieces)', price:1500, desc:'Succulent cut of tender meat. Pan-seared or grilled. Served with fries, salad and mushroom or barbecue sauce.', image:IMG.hero },
    { id:'mn-8', category:'mains', name:'Chicken Tikka Breast 🌶️', price:600, desc:'Grilled chicken marinated with spices, cooked to perfection.', image:IMG.hero },
    { id:'mn-9', category:'mains', name:'Chicken Tikka Leg 🌶️', price:550, desc:'Grilled chicken leg marinated with spices, cooked to perfection.', image:IMG.hero },
    { id:'mn-10', category:'mains', name:'Poussin Chicken (1/4) 🌶️', price:600, desc:'Gourmet choice with delicate flavor of tender chicken marinated with spices, dipped in poussin sauce.', image:IMG.hero },
    { id:'mn-11', category:'mains', name:'Poussin Chicken (1/2) 🌶️', price:1200, desc:'Gourmet choice with delicate flavor of tender chicken marinated with spices, dipped in poussin sauce.', image:IMG.hero },
    { id:'mn-12', category:'mains', name:'Boneless Chicken (3 Skewers)', price:900, desc:'Boneless chicken pieces, tender in texture and bursts in flavor and seasonings.', image:IMG.hero },
    { id:'mn-13', category:'mains', name:'Tender Temptations', price:850, desc:'Four crunchy chicken tenders served with fries and salad.', image:IMG.hero },
    { id:'mn-14', category:'mains', name:'Chefroyale Crispy Chicken', price:900, desc:'Crispy fried chicken served with fries.', image:IMG.hero },
    { id:'mn-15', category:'mains', name:'Chicken Wings — Plain (4 Pcs)', price:500, desc:'Juicy chicken wings, plain fried. Crispy and delicious.', image:IMG.hero },
    { id:'mn-16', category:'mains', name:'Chicken Wings — Peri Peri 🌶️ (4 Pcs)', price:550, desc:'Juicy chicken wings glazed in spicy peri peri sauce.', image:IMG.hero },
    { id:'mn-17', category:'mains', name:'Chicken Wings — Honey-Glazed (4 Pcs)', price:550, desc:'Juicy chicken wings with a sweet, sticky honey glaze.', image:IMG.hero },
    { id:'mn-18', category:'mains', name:'Chicken Wings — Barbecue (4 Pcs)', price:550, desc:'Juicy chicken wings tossed in smoky barbecue sauce.', image:IMG.hero },

    // ── Vegetarian ──
    { id:'vg-1', category:'vegetarian', name:'Stir Fry Veg', price:550, desc:'A colorful mix of vegetables, thinly sliced and cooked in bursting flavours. Crispy and fresh!', image:IMG.gall3 },
    { id:'vg-2', category:'vegetarian', name:'Bombay Mix Veg 🌶️', price:400, desc:'A colorful mix of vegetables, finely cubed and cooked in Indian spices, bursting in flavours.', image:IMG.gall3 },
    { id:'vg-3', category:'vegetarian', name:'Daal Curry', price:400, desc:'A comforting and aromatic dish made from lentils, cooked to creamy perfection with a blend of spices.', image:IMG.gall3 },
    { id:'vg-4', category:'vegetarian', name:'Naan Bread (Plain)', price:200, desc:'A soft and fluffy bread, with a deliciously complex flavor.', image:IMG.gall3 },
    { id:'vg-5', category:'vegetarian', name:'Naan Bread (Butter / Garlic)', price:250, desc:'A soft and fluffy bread, brushed with butter or garlic (your choice).', image:IMG.gall3 },

    // ── Desserts & Cakes ──
    { id:'ds-1', category:'desserts', name:'Mini Cheesecake', price:350, desc:'A luscious, creamy cheesecake with smooth velvety filling. Flavors: Blueberry, Strawberry, Pistachio, Lotus.', image:IMG.gall3 },
    { id:'ds-2', category:'desserts', name:'Choc Mousse Cup', price:400, desc:'Rich, creamy chocolate mousse layered in a dessert cup and topped with chocolate shavings.', image:IMG.gall3 },
    { id:'ds-3', category:'desserts', name:'Monster Waffle', price:700, desc:'Your perfect waffle served with ice cream. Choose topping: Chocolate Sauce, White Choc Sauce or Strawberries.', image:IMG.gall3 },
    { id:'ds-4', category:'desserts', name:'Ice Cream (1 Scoop)', price:250, desc:'One scoop serving. Pick your flavor: Vanilla, Chocolate, Strawberry.', image:IMG.gall3 },
    { id:'ds-5', category:'desserts', name:'Fruit Salad', price:500, desc:'A refreshing mix of fresh seasonal fruits, served chill.', image:IMG.gall3 },
    { id:'ds-6', category:'desserts', name:'Fruit Salad with Ice Cream', price:750, desc:'A refreshing mix of fresh seasonal fruits served chill, topped with a scoop of ice cream.', image:IMG.gall3 },
    { id:'ds-7', category:'desserts', name:'Cake Slice (Blackforest / Choc / Vanilla)', price:450, desc:'A generous slice of your choice: Blackforest, Chocolate or Vanilla cake.', image:IMG.gall3 },
    { id:'ds-8', category:'desserts', name:'Milk Cake', price:300, desc:'A rich and traditional Arabic dessert, dense and creamy, topped with petals.', image:IMG.gall3 },
    { id:'ds-9', category:'desserts', name:'Bento Cake', price:600, desc:'Miniature cakes with a delightful twist for special celebrations.', image:IMG.gall3 },
    { id:'ds-10', category:'desserts', name:'Full Cake 1kg (Blackforest / Choc / Vanilla)', price:3500, desc:'A full 1kg signature cake. Available in Blackforest, Chocolate or Vanilla. Order in advance.', image:IMG.gall3 },
    { id:'ds-11', category:'desserts', name:'Full Cake 1kg (Fruit Cake)', price:4000, desc:'A full 1kg rich fruit cake. Order in advance.', image:IMG.gall3 },

    // ── Beverages ──
    { id:'bv-1', category:'beverages', name:'Espresso (R)', price:200, desc:'Hot Espresso — Regular size. Large: KES 250.', image:IMG.vip },
    { id:'bv-2', category:'beverages', name:'Cappuccino (R)', price:300, desc:'Hot Cappuccino — Regular size. Large: KES 400.', image:IMG.vip },
    { id:'bv-3', category:'beverages', name:'Latte (R)', price:300, desc:'Hot Latte — Regular size. Large: KES 400.', image:IMG.vip },
    { id:'bv-4', category:'beverages', name:'Mocha (R)', price:320, desc:'Hot Mocha — Regular size. Large: KES 450.', image:IMG.vip },
    { id:'bv-5', category:'beverages', name:'Americano (R)', price:280, desc:'Hot Americano — Regular size. Large: KES 320.', image:IMG.vip },
    { id:'bv-6', category:'beverages', name:'Arabic Coffee (R)', price:150, desc:'Traditional Arabic Coffee — Regular size. Large: KES 200.', image:IMG.vip },
    { id:'bv-7', category:'beverages', name:'Matcha (R)', price:350, desc:'Hot Matcha — Regular size. Large: KES 450.', image:IMG.vip },
    { id:'bv-8', category:'beverages', name:'Cortado (R)', price:250, desc:'Hot Cortado — Regular size. Large: KES 300.', image:IMG.vip },
    { id:'bv-9', category:'beverages', name:'Iced Latte (R)', price:400, desc:'Iced Latte — Regular size. Large: KES 450.', image:IMG.vip },
    { id:'bv-10', category:'beverages', name:'Iced Matcha (R)', price:400, desc:'Iced Matcha — Regular size. Large: KES 450.', image:IMG.vip },
    { id:'bv-11', category:'beverages', name:'Coffee Frappe (R)', price:400, desc:'Iced Coffee Frappe — Regular size. Large: KES 450.', image:IMG.vip },
    { id:'bv-12', category:'beverages', name:'Royale Masala Tea', price:450, desc:'Our signature masala tea — rich, spiced and warming.', image:IMG.vip },
    { id:'bv-13', category:'beverages', name:'Mint Tea', price:200, desc:'Fresh mint tea.', image:IMG.vip },
    { id:'bv-14', category:'beverages', name:'Hot Chocolate', price:400, desc:'Rich, creamy hot chocolate.', image:IMG.vip },
    { id:'bv-15', category:'beverages', name:'Karak Tea', price:250, desc:'Rich, spiced Arabic-style Karak tea.', image:IMG.vip },
    { id:'bv-16', category:'beverages', name:'African Tea', price:200, desc:'Classic brewed African tea.', image:IMG.vip },
    { id:'bv-17', category:'beverages', name:'Blue Mojito (Mocktail)', price:500, desc:'A refreshing, fruity blue-tinted mocktail.', image:IMG.vip },
    { id:'bv-18', category:'beverages', name:'Hibiscus Bliss (Mocktail)', price:500, desc:'Hibiscus-infused refreshing mocktail.', image:IMG.vip },
    { id:'bv-19', category:'beverages', name:'Chefroyale Mint Mojito (Mocktail)', price:500, desc:'Our signature mint mojito — refreshing and zingy.', image:IMG.vip },
    { id:'bv-20', category:'beverages', name:'Pina Colada (Mocktail)', price:500, desc:'Tropical pineapple and coconut mocktail.', image:IMG.vip },
    { id:'bv-21', category:'beverages', name:'Passion Fusion (Fresh Juice)', price:450, desc:'Fresh passion fruit juice blend.', image:IMG.vip },
    { id:'bv-22', category:'beverages', name:'Orange Juice (Fresh)', price:500, desc:'Freshly squeezed orange juice.', image:IMG.vip },
    { id:'bv-23', category:'beverages', name:'Mango Juice (Fresh)', price:450, desc:'Fresh mango juice blend.', image:IMG.vip },
    { id:'bv-24', category:'beverages', name:'Avocado Juice', price:550, desc:'Creamy blended avocado juice.', image:IMG.vip },
    { id:'bv-25', category:'beverages', name:'Vanilla Frappe (Shake)', price:500, desc:'Creamy vanilla milkshake frappe.', image:IMG.vip },
    { id:'bv-26', category:'beverages', name:'Strawberry Frosty (Shake)', price:500, desc:'Sweet strawberry milkshake.', image:IMG.vip },
    { id:'bv-27', category:'beverages', name:'Cocoa Milkshake', price:500, desc:'Rich, creamy chocolate cocoa milkshake.', image:IMG.vip },
    { id:'bv-28', category:'beverages', name:'Kitkat Freak-Shake', price:800, desc:'An over-the-top loaded Kitkat milkshake experience.', image:IMG.vip },
    { id:'bv-29', category:'beverages', name:'Lotus Freak-Shake', price:800, desc:'An over-the-top loaded Lotus Biscoff milkshake experience.', image:IMG.vip },
    { id:'bv-30', category:'beverages', name:'Oreo Fudge Freak-Shake', price:800, desc:'An over-the-top Oreo and fudge milkshake experience.', image:IMG.vip },
    { id:'bv-31', category:'beverages', name:'Soda', price:100, desc:'Chilled soda of your choice.', image:IMG.vip },
    { id:'bv-32', category:'beverages', name:'Mineral Water (750ml)', price:100, desc:'Chilled mineral water — large bottle.', image:IMG.vip },

    // ── Kids Menu ──
    { id:'kd-1', category:'kids', name:'Mini Shawarma & Fries', price:250, desc:'A kid-sized shawarma wrap served with fries.', image:IMG.gall3 },
    { id:'kd-2', category:'kids', name:'Classic Beef Burger & Fries', price:700, desc:'A classic beef burger served with fries — kids love it!', image:IMG.hero },
    { id:'kd-3', category:'kids', name:'Crispy Drumstick & Fries', price:300, desc:'A crispy fried drumstick served with fries.', image:IMG.hero },
    { id:'kd-4', category:'kids', name:'Chicken Tenders & Fries', price:500, desc:'Crunchy chicken tenders served with fries.', image:IMG.hero },
    { id:'kd-5', category:'kids', name:'Grilled Chicken Wrap & Fries', price:500, desc:'A grilled chicken wrap served with fries.', image:IMG.hero },
  ];

  // --- 6. CART STATE ---
  const cart = {};

  // --- 7. BUILD SIDEBAR ---
  const menuSidebar = document.getElementById('menuSidebar');
  const menuCategoryHeader = document.getElementById('menuCategoryHeader');
  const menuContainer = document.getElementById('menuGrid');

  if (menuSidebar) {
    categories.forEach((cat, idx) => {
      const btn = document.createElement('button');
      btn.className = 'menu-cat-btn' + (idx === 0 ? ' active' : '');
      btn.setAttribute('data-category', cat.id);
      btn.setAttribute('aria-label', cat.label);
      btn.innerHTML = `<span>${cat.emoji}</span> ${cat.label}`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.menu-cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        // Scroll into view on mobile
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        renderMenu(cat.id);
      });
      menuSidebar.appendChild(btn);
    });
  }

  // --- 8. RENDER MENU ITEMS ---
  function renderMenu(categoryId) {
    if (!menuContainer) return;
    const cat = categories.find(c => c.id === categoryId);
    const items = menuData.filter(item => item.category === categoryId);

    // Update category header
    if (menuCategoryHeader && cat) {
      menuCategoryHeader.innerHTML = `<span class="cat-emoji">${cat.emoji}</span><h3>${cat.label}</h3>`;
    }

    menuContainer.style.opacity = '0';
    setTimeout(() => {
      menuContainer.innerHTML = '';
      if (items.length === 0) {
        menuContainer.innerHTML = `<p style="color:var(--text-muted);grid-column:span 2;text-align:center;padding:2rem;">No items available in this category yet.</p>`;
      } else {
        items.forEach(item => {
          const qty = cart[item.id] || 0;
          const card = document.createElement('div');
          card.className = 'menu-card';
          card.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="menu-card-img" loading="lazy">
            <div class="menu-card-content">
              <div class="menu-card-header">
                <h3 class="menu-card-title">${item.name}</h3>
                <span class="menu-card-price">KES ${item.price.toLocaleString()}</span>
              </div>
              <p class="menu-card-desc">${item.desc}</p>
              <div class="menu-card-footer">
                ${qty > 0 ? `
                  <div class="qty-control">
                    <button class="qty-btn dec-btn" data-id="${item.id}" aria-label="Decrease quantity">—</button>
                    <span class="qty-val">${qty}</span>
                    <button class="qty-btn inc-btn" data-id="${item.id}" aria-label="Increase quantity">+</button>
                  </div>` : `
                  <button class="btn-add-to-cart" data-id="${item.id}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    Add to Cart
                  </button>`}
              </div>
            </div>
          `;
          menuContainer.appendChild(card);
        });
      }
      menuContainer.style.opacity = '1';
      attachCartEvents();
    }, 150);
  }

  // --- 9. CART EVENT LISTENERS ---
  function attachCartEvents() {
    menuContainer.querySelectorAll('.btn-add-to-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        cart[btn.dataset.id] = 1;
        updateCart();
        reRenderActiveCategory();
      });
    });
    menuContainer.querySelectorAll('.inc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cart[btn.dataset.id] = (cart[btn.dataset.id] || 0) + 1;
        updateCart();
        reRenderActiveCategory();
      });
    });
    menuContainer.querySelectorAll('.dec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (cart[btn.dataset.id] > 1) {
          cart[btn.dataset.id]--;
        } else {
          delete cart[btn.dataset.id];
        }
        updateCart();
        reRenderActiveCategory();
      });
    });
  }

  function reRenderActiveCategory() {
    const activeBtn = document.querySelector('.menu-cat-btn.active');
    if (activeBtn) renderMenu(activeBtn.dataset.category);
  }

  // --- 10. UPDATE CART & FLOATING BAR / MODAL DRAWER ---
  const floatingBar         = document.getElementById('floatingCartBar');
  const cartBadge           = document.getElementById('cartBadge');
  const cartTotalPrice      = document.getElementById('cartTotalPrice');
  const cartTotalCount      = document.getElementById('cartTotalCount');
  const btnOpenCart         = document.getElementById('btnOpenCart');
  const cartBarTrigger      = document.getElementById('cartBarTrigger');

  const cartModalOverlay     = document.getElementById('cartModalOverlay');
  const cartModalDrawer      = document.getElementById('cartModalDrawer');
  const btnCloseCart        = document.getElementById('btnCloseCart');
  const cartModalItems      = document.getElementById('cartModalItems');
  const cartNotesInput      = document.getElementById('cartNotesInput');
  const cartModalSubtotal   = document.getElementById('cartModalSubtotal');
  const btnCartWhatsAppCheckout = document.getElementById('btnCartWhatsAppCheckout');

  function openCartModal() {
    if (Object.keys(cart).length === 0) return;
    if (cartModalOverlay) cartModalOverlay.classList.add('active');
    if (cartModalDrawer) cartModalDrawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeCartModal() {
    if (cartModalOverlay) cartModalOverlay.classList.remove('active');
    if (cartModalDrawer) cartModalDrawer.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (btnOpenCart) btnOpenCart.addEventListener('click', openCartModal);
  if (cartBarTrigger) cartBarTrigger.addEventListener('click', openCartModal);
  if (btnCloseCart) btnCloseCart.addEventListener('click', closeCartModal);
  if (cartModalOverlay) cartModalOverlay.addEventListener('click', closeCartModal);
  if (cartNotesInput) cartNotesInput.addEventListener('input', generateWhatsAppUrl);

  function updateCart() {
    let totalItems = 0, totalPrice = 0;

    for (const [id, qty] of Object.entries(cart)) {
      const item = menuData.find(m => m.id === id);
      if (!item) continue;
      totalItems += qty;
      totalPrice += item.price * qty;
    }

    if (totalItems > 0) {
      if (cartBadge) cartBadge.textContent = totalItems;
      if (cartTotalPrice) cartTotalPrice.textContent = `KES ${totalPrice.toLocaleString()}`;
      if (cartTotalCount) cartTotalCount.textContent = `${totalItems} item${totalItems > 1 ? 's' : ''} in order`;
      if (floatingBar) floatingBar.classList.add('active');
      renderCartModalItems();
      generateWhatsAppUrl();
    } else {
      if (floatingBar) floatingBar.classList.remove('active');
      closeCartModal();
    }
  }

  // --- 7B. BUILD FILTER CHIPS ---
  const menuFilterChips = document.getElementById('menuFilterChips');
  const filterChipsData = [
    { id: 'all', label: 'All Categories', emoji: '✨', targetCat: 'english-breakfast' },
    { id: 'breakfast', label: 'Breakfast', emoji: '🍳', targetCat: 'english-breakfast' },
    { id: 'burgers-pizza', label: 'Burgers & Pizza', emoji: '🍕', targetCat: 'burgers' },
    { id: 'rice-coastal', label: 'Rice & Coastal', emoji: '🍚', targetCat: 'rice' },
    { id: 'curries-seafood', label: 'Curries & Seafood', emoji: '🦐', targetCat: 'curries' },
    { id: 'mains', label: 'Mains & Grills', emoji: '🍽️', targetCat: 'mains' },
    { id: 'veg', label: 'Vegetarian', emoji: '🥦', targetCat: 'vegetarian' },
    { id: 'desserts', label: 'Desserts & Cakes', emoji: '🍰', targetCat: 'desserts' },
    { id: 'beverages', label: 'Beverages', emoji: '☕', targetCat: 'beverages' },
    { id: 'kids', label: 'Kids Menu', emoji: '👦', targetCat: 'kids' },
  ];

  if (menuFilterChips) {
    filterChipsData.forEach((chip, idx) => {
      const btn = document.createElement('button');
      btn.className = 'filter-chip' + (idx === 0 ? ' active' : '');
      btn.setAttribute('data-target', chip.targetCat);
      btn.innerHTML = `<span>${chip.emoji}</span> ${chip.label}`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');

        // Activate target category in sidebar
        const catBtn = document.querySelector(`.menu-cat-btn[data-category="${chip.targetCat}"]`);
        if (catBtn) {
          document.querySelectorAll('.menu-cat-btn').forEach(b => b.classList.remove('active'));
          catBtn.classList.add('active');
          catBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
        renderMenu(chip.targetCat);
      });
      menuFilterChips.appendChild(btn);
    });
  }

  function renderCartModalItems() {
    if (!cartModalItems) return;
    cartModalItems.innerHTML = '';

    for (const [id, qty] of Object.entries(cart)) {
      const item = menuData.find(m => m.id === id);
      if (!item) continue;

      const itemRow = document.createElement('div');
      itemRow.className = 'cart-modal-item-row';
      itemRow.innerHTML = `
        <div class="cart-item-top-row">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-title-box">
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-unit-price">KES ${item.price.toLocaleString()} each</span>
          </div>
          <button class="btn-remove-item" data-id="${item.id}" aria-label="Remove item">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
        <div class="cart-item-bottom-row">
          <div class="qty-control">
            <button class="qty-btn modal-dec-btn" data-id="${item.id}" aria-label="Decrease quantity">—</button>
            <span class="qty-val">${qty}</span>
            <button class="qty-btn modal-inc-btn" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
          <div class="cart-item-price-tag">
            <span class="cart-item-subtotal-label">Subtotal:</span>
            <span class="cart-item-subtotal">KES ${(item.price * qty).toLocaleString()}</span>
          </div>
        </div>
      `;
      cartModalItems.appendChild(itemRow);
    }

    // Attach events inside modal
    cartModalItems.querySelectorAll('.modal-inc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        cart[btn.dataset.id] = (cart[btn.dataset.id] || 0) + 1;
        updateCart();
        reRenderActiveCategory();
      });
    });

    cartModalItems.querySelectorAll('.modal-dec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (cart[btn.dataset.id] > 1) {
          cart[btn.dataset.id]--;
        } else {
          delete cart[btn.dataset.id];
        }
        updateCart();
        reRenderActiveCategory();
      });
    });

    cartModalItems.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        delete cart[btn.dataset.id];
        updateCart();
        reRenderActiveCategory();
      });
    });
  }

  function generateWhatsAppUrl() {
    let totalItems = 0, totalPrice = 0;
    let msg = `Hi Chef Royale, I'd like to place a takeaway/delivery order 🍲\n\n`;

    for (const [id, qty] of Object.entries(cart)) {
      const item = menuData.find(m => m.id === id);
      if (!item) continue;
      totalItems += qty;
      totalPrice += item.price * qty;
      msg += `• ${qty}x ${item.name} — KES ${(item.price * qty).toLocaleString()}\n`;
    }

    msg += `\n*Total Amount: KES ${totalPrice.toLocaleString()}*`;

    const notes = cartNotesInput ? cartNotesInput.value.trim() : '';
    if (notes) {
      msg += `\n\n*Special Instructions:* ${notes}`;
    }

    msg += `\n\nPlease confirm prep time and pickup/delivery details. Thank you!`;

    if (cartModalSubtotal) cartModalSubtotal.textContent = `KES ${totalPrice.toLocaleString()}`;
    if (btnCartWhatsAppCheckout) btnCartWhatsAppCheckout.href = `https://wa.me/254718900400?text=${encodeURIComponent(msg)}`;
  }

  // --- 11. GALLERY & LIGHTBOX ---
  const galleryItems  = document.querySelectorAll('.gallery-item');
  const lightbox      = document.getElementById('lightbox');
  const lightboxImg   = lightbox && lightbox.querySelector('.lightbox-img');
  const lightboxTitle = lightbox && lightbox.querySelector('.lightbox-caption h4');
  const lightboxDesc  = lightbox && lightbox.querySelector('.lightbox-caption p');
  const lightboxClose = lightbox && lightbox.querySelector('.lightbox-close');
  const prevBtn       = lightbox && lightbox.querySelector('.lightbox-btn-prev');
  const nextBtn       = lightbox && lightbox.querySelector('.lightbox-btn-next');
  const galleryData   = Array.from(galleryItems).map(item => ({
    src: item.getAttribute('data-src'), title: item.getAttribute('data-title'), desc: item.getAttribute('data-desc')
  }));
  let currentIdx = 0;

  function showLightbox(idx) {
    currentIdx = idx;
    const d = galleryData[currentIdx];
    lightboxImg.src = d.src;
    lightboxTitle.textContent = d.title;
    lightboxDesc.textContent = d.desc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() { lightbox.classList.remove('active'); document.body.style.overflow = ''; }
  function prevImage() { showLightbox((currentIdx - 1 + galleryData.length) % galleryData.length); }
  function nextImage() { showLightbox((currentIdx + 1) % galleryData.length); }

  galleryItems.forEach((item, idx) => item.addEventListener('click', () => showLightbox(idx)));
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', prevImage);
  if (nextBtn) nextBtn.addEventListener('click', nextImage);
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });
  let touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    lightbox.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) diff > 0 ? nextImage() : prevImage();
    }, { passive: true });
  }

  // --- 12. TESTIMONIALS CAROUSEL ---
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots   = document.querySelectorAll('.testimonial-dot');
  let currentSlide = 0, slideInterval;

  function showSlide(idx) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[idx].classList.add('active');
    dots[idx].classList.add('active');
    const track = document.querySelector('.testimonial-track');
    if (track) track.style.transform = `translateX(-${idx * 100}%)`;
    currentSlide = idx;
  }
  function startSlide() { slideInterval = setInterval(() => showSlide((currentSlide + 1) % slides.length), 5000); }
  dots.forEach((dot, idx) => dot.addEventListener('click', () => { showSlide(idx); clearInterval(slideInterval); startSlide(); }));
  if (slides.length > 0) { showSlide(0); startSlide(); }

  // --- 13. INITIAL RENDER ---
  renderMenu('english-breakfast');
});
