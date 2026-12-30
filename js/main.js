document.addEventListener('DOMContentLoaded', () => {
  // --- HELPERS ---
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const toastContainer = document.getElementById('toastContainer');
  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(16px)';
      toast.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      setTimeout(() => toast.remove(), 240);
    }, 2600);
  }

  async function copyText(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`✓ ${label} copied to clipboard`);
    } catch {
      showToast(`Unable to copy ${label}`);
    }
  }

  // --- 1. SCROLL PROGRESS, STICKY HEADER, SCROLLSPY & BACK TO TOP ---
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const desktopNavLinks = document.querySelectorAll('header nav .nav-link[data-section]');
  const trackedSections = ['home', 'about', 'catering', 'restaurant', 'gallery', 'find-us']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function handleScroll() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 50);

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      scrollProgress.style.width = `${pct}%`;
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    // Scrollspy
    const probeY = scrollY + 140;
    let currentSectionId = 'home';
    for (const sec of trackedSections) {
      if (sec.offsetTop <= probeY) {
        currentSectionId = sec.id;
      }
    }
    desktopNavLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === currentSectionId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reveal animations — eagerly reveal anything visible, jumped-to, or scrolled past
  const revealSections = document.querySelectorAll('.reveal-section');
  function revealVisibleSections() {
    const thresholdY = window.innerHeight + 100;
    revealSections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        sec.classList.add('visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '80px 0px 80px 0px' });
    revealSections.forEach(sec => revealObs.observe(sec));
  } else {
    revealSections.forEach(sec => sec.classList.add('visible'));
  }

  window.addEventListener('scroll', revealVisibleSections, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealVisibleSections, 60));
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href')?.slice(1);
      if (targetId) {
        const target = document.getElementById(targetId);
        if (target) {
          target.classList.add('visible');
          target.closest('.reveal-section')?.classList.add('visible');
          const targetTop = target.getBoundingClientRect().top + window.scrollY;
          revealSections.forEach(sec => {
            if (sec.offsetTop <= targetTop + 200) sec.classList.add('visible');
          });
        }
      }
      setTimeout(revealVisibleSections, 120);
    });
  });
  revealVisibleSections();

  // --- 2. LIVE MOMBASA KITCHEN STATUS ---
  const kitchenStatusBadge = document.getElementById('kitchenStatusBadge');
  function updateKitchenStatus() {
    if (!kitchenStatusBadge) return;
    let eatHour = 12;
    try {
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Nairobi',
        hour: 'numeric',
        hour12: false
      });
      eatHour = parseInt(formatter.format(new Date()), 10);
    } catch {
      const now = new Date();
      eatHour = (now.getUTCHours() + 3) % 24;
    }

    const isOpen = eatHour >= 8 && eatHour < 22;
    const textEl = kitchenStatusBadge.querySelector('.status-text');
    kitchenStatusBadge.classList.toggle('is-closed', !isOpen);
    if (textEl) {
      textEl.textContent = isOpen
        ? 'Open Now • Serving Until 10:00 PM EAT'
        : 'Opens Daily 8:00 AM • Pre-Order via WhatsApp';
    }
  }
  updateKitchenStatus();
  setInterval(updateKitchenStatus, 60000);

  // --- 3. MOBILE NAVIGATION DRAWER ---
  const hamburger = document.getElementById('hamburgerBtn');
  const navDrawer = document.getElementById('mobileDrawer');
  const navOverlay = document.getElementById('mobileOverlay');
  const mobileDrawerClose = document.getElementById('mobileDrawerClose');
  const drawerLinks = document.querySelectorAll('.mobile-nav-drawer .nav-link, .mobile-nav-drawer .btn');

  function setMobileMenu(open) {
    if (!hamburger || !navDrawer || !navOverlay) return;
    const spans = hamburger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
      navDrawer.classList.add('open');
      navOverlay.classList.add('active');
      navDrawer.setAttribute('aria-hidden', 'false');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
      navDrawer.classList.remove('open');
      navOverlay.classList.remove('active');
      navDrawer.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      setMobileMenu(!navDrawer.classList.contains('open'));
    });
  }
  if (mobileDrawerClose) mobileDrawerClose.addEventListener('click', () => setMobileMenu(false));
  if (navOverlay) navOverlay.addEventListener('click', () => setMobileMenu(false));
  drawerLinks.forEach(link => link.addEventListener('click', () => setMobileMenu(false)));

  // --- 4. INTERACTIVE STORY PILLARS ---
  const storyPillarsData = {
    coastal: {
      copy: 'We combine culinary precision with coastal warmth — slow-simmering authentic Swahili Biriani, crafting fresh Swahili breakfasts, gourmet burgers, wood-baked pizzas, pastas, coastal curries, seafood, and decadent desserts every day.',
      highlights: ['Authentic Swahili & Coastal Spices', 'Freshly Prepared Daily (8 AM – 10 PM)'],
      img: 'assets/images/gallery-2.jpg',
      alt: 'Signature Coastal Biryani at Chef Royale',
      tag: 'Signature Craft',
      caption: 'Authentic Coastal Biriani & Spice Tradition'
    },
    catering: {
      copy: 'From intimate family milestones to 400-guest receptions at Afraah Banquet Hall, our catering teams handle bespoke menu curation, gold-brushed tableware, floral styling, and uniformed service staff.',
      highlights: ['Gold Cutlery & Luxury Styling', 'Full Setup & Banquet Coordination'],
      img: 'assets/images/gallery-1.jpg',
      alt: 'Luxury wedding buffet styling with uniformed staff',
      tag: 'Events & Banquets',
      caption: 'Full-Service Royal Buffets & Live Stations'
    },
    venues: {
      copy: 'Host effortlessly at our Sajjad Rashid Road venue in Kizingo — featuring our 1st-floor VIP Dining Room (10–15 guests), 2nd-floor Celebration Room (30–40 guests), and complimentary private parking.',
      highlights: ['1st Floor VIP Room (10–15)', '2nd Floor Party Room (30–40)'],
      img: 'assets/images/gallery-4.jpg',
      alt: 'Private VIP dining room table setting',
      tag: 'Kizingo Venue',
      caption: 'Private VIP & Celebration Dining Spaces'
    }
  };

  const storyTabs = document.querySelectorAll('.story-pillar-tab');
  const storyCopy = document.getElementById('storyPillarCopy');
  const storyHighlights = document.getElementById('storyPillarHighlights');
  const storyImg = document.getElementById('storyShowcaseImg');
  const storyCaption = document.getElementById('storyShowcaseCaption');

  storyTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.pillar;
      const data = storyPillarsData[key];
      if (!data) return;

      storyTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (storyCopy) storyCopy.textContent = data.copy;
      if (storyHighlights) {
        storyHighlights.innerHTML = data.highlights.map(h => `<span>${escapeHtml(h)}</span>`).join('');
      }
      if (storyImg) {
        storyImg.style.opacity = '0.2';
        setTimeout(() => {
          storyImg.src = data.img;
          storyImg.alt = data.alt;
          storyImg.style.opacity = '1';
        }, 160);
      }
      if (storyCaption) {
        storyCaption.innerHTML = `<span class="caption-tag">${escapeHtml(data.tag)}</span><strong>${escapeHtml(data.caption)}</strong>`;
      }
    });
  });

  // --- 5. INTERACTIVE EVENT & CATERING PLANNER ---
  const eventForm = document.getElementById('eventInquiryForm');
  const eventNameInput = document.getElementById('eventName');
  const eventOccasionSelect = document.getElementById('eventOccasion');
  const eventDateInput = document.getElementById('eventDate');
  const eventVenueSelect = document.getElementById('eventVenue');
  const eventGuestsInput = document.getElementById('eventGuests');
  const eventGuestsSlider = document.getElementById('eventGuestsSlider');
  const guestCountDisplay = document.getElementById('guestCountDisplay');
  const venueRecommendation = document.getElementById('venueRecommendation');
  const eventMessagePreview = document.getElementById('eventMessagePreview');
  const btnCopyEnquiry = document.getElementById('btnCopyEnquiry');
  const addonChips = document.querySelectorAll('.addon-chip');
  const spaceCards = document.querySelectorAll('.space-card-interactive');

  const cateringPresets = {
    wedding: {
      title: 'Royal Wedding & Reception Buffet',
      desc: 'Signature Swahili Biriani, coastal grills, pastry dessert boards, gold chafing stations & full floral styling.',
      occasion: 'Wedding Reception',
      guests: 180,
      venue: 'Afraah Banquet Hall',
      addons: ['Swahili Coastal Feast', 'Gold Tableware & Floral', 'Dessert & Cake Board', 'Uniformed Service Staff']
    },
    corporate: {
      title: 'Executive Corporate VIP Dining',
      desc: 'Intimate 1st-floor VIP boardroom dining or office catering with plated mains, fresh juices & masala chai.',
      occasion: 'Corporate Catering',
      guests: 15,
      venue: 'VIP Dining Room',
      addons: ['Uniformed Service Staff', 'Gold Tableware & Floral']
    },
    shower: {
      title: 'Bridal / Baby Shower & Milestone Party',
      desc: 'Private 2nd-floor celebration room styled in white & gold with finger bites, gourmet mains & custom cake.',
      occasion: 'Baby / Bridal Shower',
      guests: 35,
      venue: 'Celebration Party Room',
      addons: ['Dessert & Cake Board', 'Gold Tableware & Floral', 'BBQ & Live Grill']
    }
  };

  const presetBtns = document.querySelectorAll('.preset-btn');
  const presetTitle = document.getElementById('presetTitle');
  const presetDesc = document.getElementById('presetDesc');
  const btnApplyPreset = document.getElementById('btnApplyPreset');
  let activePresetKey = 'wedding';

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activePresetKey = btn.dataset.preset;
      const preset = cateringPresets[activePresetKey];
      if (!preset) return;
      presetBtns.forEach(b => b.classList.toggle('active', b === btn));
      if (presetTitle) presetTitle.textContent = preset.title;
      if (presetDesc) presetDesc.textContent = preset.desc;
    });
  });

  if (eventDateInput) {
    const todayIso = new Date().toISOString().split('T')[0];
    eventDateInput.min = todayIso;
    if (!eventDateInput.value) {
      const nextWeek = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
      eventDateInput.value = nextWeek;
    }
  }

  function updateVenueRecommendation(guests) {
    if (!venueRecommendation) return;
    if (guests <= 15) {
      venueRecommendation.innerHTML = '✨ Recommended: <strong>1st Floor VIP Dining Room</strong> (10–15 guests)';
    } else if (guests <= 40) {
      venueRecommendation.innerHTML = '✨ Recommended: <strong>2nd Floor Celebration Party Room</strong> (30–40 guests)';
    } else if (guests <= 80) {
      venueRecommendation.innerHTML = '✨ Recommended: <strong>Full Off-Site Catering</strong> or <strong>Afraah Banquet Hall</strong>';
    } else {
      venueRecommendation.innerHTML = '✨ Recommended: <strong>Afraah Banquet Hall Partnership</strong> or <strong>Off-Site Venue</strong>';
    }
  }

  function syncSpaceSelection(venueName) {
    spaceCards.forEach(card => {
      const matches = card.dataset.space === venueName;
      card.classList.toggle('selected', matches);
      const pill = card.querySelector('.space-select-pill');
      if (pill) pill.textContent = matches ? 'Selected ✓' : 'Select';
    });
  }

  function buildEventWhatsAppMessage() {
    const name = (eventNameInput?.value.trim()) || '[Your Name]';
    const occasion = (eventOccasionSelect?.value) || '[Select Occasion]';
    const guests = (eventGuestsInput?.value.trim()) || '50';
    const date = (eventDateInput?.value) || '[Preferred Date]';
    const venue = (eventVenueSelect?.value) || 'Auto-Match Best Venue';
    const selectedAddons = Array.from(addonChips)
      .filter(c => c.classList.contains('active'))
      .map(c => c.dataset.addon);

    let msg = `Hi Chef Royale, I'd like to inquire about booking catering/events services 👑\n\n` +
      `Name: ${name}\n` +
      `Occasion: ${occasion}\n` +
      `Guest Count: ${guests}\n` +
      `Venue Preference: ${venue}\n` +
      `Preferred Date: ${date}`;

    if (selectedAddons.length > 0) {
      msg += `\nSelected Elements: ${selectedAddons.join(', ')}`;
    }
    return msg;
  }

  function refreshInquiryPreview() {
    const guests = Math.max(10, parseInt(eventGuestsInput?.value || '50', 10) || 50);
    if (guestCountDisplay) guestCountDisplay.textContent = `${guests} guests`;
    updateVenueRecommendation(guests);
    if (eventMessagePreview) {
      eventMessagePreview.textContent = buildEventWhatsAppMessage();
    }
  }

  if (eventGuestsSlider && eventGuestsInput) {
    eventGuestsSlider.addEventListener('input', () => {
      eventGuestsInput.value = eventGuestsSlider.value;
      refreshInquiryPreview();
    });
    eventGuestsInput.addEventListener('input', () => {
      const val = Math.min(400, Math.max(10, parseInt(eventGuestsInput.value || '10', 10) || 10));
      eventGuestsSlider.value = String(val);
      refreshInquiryPreview();
    });
  }

  [eventNameInput, eventOccasionSelect, eventDateInput].forEach(el => {
    if (el) el.addEventListener('input', refreshInquiryPreview);
  });

  if (eventVenueSelect) {
    eventVenueSelect.addEventListener('change', () => {
      syncSpaceSelection(eventVenueSelect.value);
      refreshInquiryPreview();
    });
  }

  addonChips.forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      refreshInquiryPreview();
    });
  });

  function selectEventSpace(spaceName, suggestedGuests, suggestedOccasion) {
    if (eventVenueSelect) eventVenueSelect.value = spaceName;
    if (suggestedGuests && eventGuestsInput && eventGuestsSlider) {
      eventGuestsInput.value = String(suggestedGuests);
      eventGuestsSlider.value = String(Math.min(400, suggestedGuests));
    }
    if (suggestedOccasion && eventOccasionSelect && !eventOccasionSelect.value) {
      eventOccasionSelect.value = suggestedOccasion;
    }
    syncSpaceSelection(spaceName);
    refreshInquiryPreview();
    showToast(`✓ Venue set to ${spaceName}`);
  }

  spaceCards.forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.hall-wa-link')) return;
      selectEventSpace(
        card.dataset.space,
        parseInt(card.dataset.guests || '50', 10),
        card.dataset.occasion
      );
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.closest('.hall-wa-link')) return;
        e.preventDefault();
        selectEventSpace(
          card.dataset.space,
          parseInt(card.dataset.guests || '50', 10),
          card.dataset.occasion
        );
      }
    });
  });

  if (btnApplyPreset) {
    btnApplyPreset.addEventListener('click', () => {
      const preset = cateringPresets[activePresetKey];
      if (!preset) return;
      if (eventOccasionSelect) eventOccasionSelect.value = preset.occasion;
      if (eventGuestsInput && eventGuestsSlider) {
        eventGuestsInput.value = String(preset.guests);
        eventGuestsSlider.value = String(Math.min(400, preset.guests));
      }
      if (eventVenueSelect) eventVenueSelect.value = preset.venue;
      addonChips.forEach(chip => {
        chip.classList.toggle('active', preset.addons.includes(chip.dataset.addon));
      });
      syncSpaceSelection(preset.venue);
      refreshInquiryPreview();
      showToast(`✓ Applied ${preset.title}`);
      document.getElementById('cateringForm')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (btnCopyEnquiry) {
    btnCopyEnquiry.addEventListener('click', () => {
      copyText(buildEventWhatsAppMessage(), 'Event brief');
    });
  }

  if (eventForm) {
    eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = buildEventWhatsAppMessage();
      window.open(`https://wa.me/254722736345?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
  refreshInquiryPreview();

  // --- 6. MENU CATEGORIES & DATA ---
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
    { id: 'kids', emoji: '👦', label: 'Kids Menu' }
  ];

  const IMG = {
    hero:  'assets/images/hero-bg.jpg',
    bir:   'assets/images/gallery-2.jpg',
    gall1: 'assets/images/gallery-1.jpg',
    gall3: 'assets/images/gallery-3.jpg',
    vip:   'assets/images/gallery-4.jpg'
  };

  const menuData = [
    // English Breakfast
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

    // Swahili Breakfast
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
    { id:'sb-12', category:'swahili-breakfast', name:'Chapati', price:200, desc:'Sweet & triangular fluffy fried swahili bread.', image:'assets/images/chapati.jpg' },
    { id:'sb-13', category:'swahili-breakfast', name:'Mbaazi', price:300, desc:'Pigeon beans soaked in coconut cream and light spices.', image:'assets/images/mbaazi.jpg' },

    // Breakfast Specials
    { id:'bsp-1', category:'breakfast-specials', name:'Maini (Liver)', price:1000, desc:'Liver pan-seared to perfection, lightly seasoned with caramelized onions. Served with 1 chapati & a bottle of water.', image:'assets/images/maini-(liver).jpg' },
    { id:'bsp-2', category:'breakfast-specials', name:'Mutton Soup', price:600, desc:'Slow-simmered tender mutton enriched with aromatic herbs and fresh vegetables. Served with 2 toast or 1 chapati.', image:'assets/images/mutton-soup.jpg' },

    // Breakfast Combos
    { id:'bc-1', category:'breakfast-combos', name:'Swahili Breakfast Combo', price:2500, desc:'Fried liver, 2 portions of soup, 2 chapatis, 2 kebabs, 2 sambusas, 4 viazi karai, 2 African teas & 2 fresh juices.', image:'assets/images/swahili-breakfast-combo.jpg' },
    { id:'bc-2', category:'breakfast-combos', name:'English Breakfast Combo', price:2000, desc:'2 toast bread, 1 baked beans, 1 diced potatoes, 2 sausages, 2 choices of eggs, 1 fruit salad, 1 juice & 1 tea or coffee.', image:'assets/images/english-breakfast-combo.jpg' },

    // Salads
    { id:'sal-1', category:'salads', name:'Green Salad', price:400, desc:'Crisp mixed greens tossed in a light, tangy vinaigrette.', image:'assets/images/green-salad.jpg' },
    { id:'sal-2', category:'salads', name:'Chicken Salad', price:700, desc:'Tender grilled chicken on fresh greens, finished with a light flavorful dressing.', image:'assets/images/chicken-salad.jpg' },

    // Sandwiches
    { id:'sw-1', category:'sandwiches', name:'Royale Shawarma', price:650, desc:'Juicy grilled peri peri chicken, lettuce, special sauces, wrapped around a pita. Served with fries.', image:IMG.hero },
    { id:'sw-2', category:'sandwiches', name:'Smoky Barbecue', price:1200, desc:'Grilled chicken with smoky barbecue sauce and lettuce. Served with fries.', image:IMG.hero },
    { id:'sw-3', category:'sandwiches', name:'Peri Peri Chicken Sandwich', price:1200, desc:'Charcoal grilled periperi chicken with lettuce and creamy mayo. Served with fries.', image:IMG.hero },
    { id:'sw-4', category:'sandwiches', name:'Club Sandwich', price:1200, desc:'Chicken, cucumber, lettuce and cocktail sauce. Served with fries.', image:IMG.hero },
    { id:'sw-5', category:'sandwiches', name:'Smoky Beef Sandwich', price:1200, desc:'Tender beef with smoky barbecue sauce and caramalised onions. Served with fries.', image:IMG.hero },
    { id:'sw-6', category:'sandwiches', name:'Tuna Sandwich', price:1200, desc:'Creamy tuna with cucumber, lettuce and mayo. Served with fries.', image:IMG.hero },
    { id:'sw-7', category:'sandwiches', name:'Boiled Beef Sandwich', price:1200, desc:'Seasoned boiled beef with fresh vegetables and special sauce. Served with fries.', image:IMG.hero },
    { id:'sw-8', category:'sandwiches', name:'Royal Chicken Sandwich', price:1200, desc:'Spicy chicken with hot sauce. Served with fries.', image:IMG.hero },

    // Burgers
    { id:'bg-1', category:'burgers', name:'Royale Burger', price:1200, desc:'Premium beef patty, topped with lettuce, tomato, cheese, pickles, caramelised onions, special royale sauce. Served with fries.', image:'assets/images/royale-burger.jpg' },
    { id:'bg-2', category:'burgers', name:'Classic Beef Burger', price:1200, desc:'Juicy beef patty topped with cheese, lettuce, tomato, onions and special sauces. Served with fries.', image:'assets/images/classic-beef-burger.jpg' },
    { id:'bg-3', category:'burgers', name:'Dynamite Beef Burger 🌶️', price:1200, desc:'Spicy beef burger, topped with lettuce, tomato, pickles, cheese and hot sauce. Served with fries!', image:'assets/images/dynamite-beef-burger.jpg' },
    { id:'bg-4', category:'burgers', name:'Double Beef Burger', price:1200, desc:'Double juicy beef patties topped with cheese, lettuce, special sauce, all on a soft bun. Served with fries!', image:'assets/images/double-beef-burger.jpg' },
    { id:'bg-5', category:'burgers', name:'Veggie Burger', price:800, desc:'A delicious patty made from fresh vegetables, topped with lettuce, tomato, pickles, and mayo. Served with fries!', image:'assets/images/veggie-burger.jpg' },
    { id:'bg-6', category:'burgers', name:'Crispy Chicken Burger', price:1200, desc:'Tender crispy chicken fillet fried to perfection, topped with lettuce, tomato and our special sauce. Served with fries!', image:'assets/images/crispy-chicken-burger.jpg' },

    // Pizza
    { id:'pz-1', category:'pizza', name:'Royale Hawaiian', price:1400, desc:'A classic combination of chicken, pineapple, and gooey mozzarella cheese on a golden crust.', image:'assets/images/royale-hawaiian-pizza.jpg' },
    { id:'pz-2', category:'pizza', name:'Margherita', price:1000, desc:'A classic blend of fresh tomatoes, basil, and creamy mozzarella on a thin, crispy crust.', image:'assets/images/margherita-pizza.jpg' },
    { id:'pz-3', category:'pizza', name:'Peri-Peri 🌶️', price:1200, desc:'Grilled chicken, bell peppers, onions, and spicy peri peri sauce on our classic crust.', image:'assets/images/peri-peri-pizza.jpg' },
    { id:'pz-4', category:'pizza', name:'Royale Supreme', price:1400, desc:'Loaded with savory minced beef, black olives, fresh vegetables, melted cheese, and zesty sauce.', image:'assets/images/royale-supreme-pizza.jpg' },
    { id:'pz-5', category:'pizza', name:'Tuna Melt Pizza', price:1300, desc:'Blend of flaky tuna, creamy melted cheese, and tangy tomato sauce on our crispy crust.', image:'assets/images/tuna-melt-pizza.jpg' },
    { id:'pz-6', category:'pizza', name:'Prawns Supreme', price:1500, desc:'Loaded with juicy prawns, fresh veggies, and savory sauce on our delicious crust.', image:'assets/images/prawns-supreme-pizza.jpg' },
    { id:'pz-7', category:'pizza', name:'Veggie Pizza', price:1100, desc:'Packed with a medley of fresh vegetables, savory sauce, and melted cheese on our classic crust.', image:'assets/images/veggie-pizza.jpg' },
    { id:'pz-8', category:'pizza', name:'Beef Lover', price:1200, desc:'Tender slices of savory steak, melted cheese, and a tangy sauce atop our signature crust.', image:'assets/images/beef-lover-pizza.jpg' },
    { id:'pz-9', category:'pizza', name:'Pizza Platter (Sharing)', price:2500, desc:'A pizza of your choice, double fries and 4 peri peri wings. Enjoy with friends!', image:'assets/images/pizza-platter-(sharing).jpg' },

    // Rice Dishes
    { id:'rd-1', category:'rice', name:'Wali Wa Kitungu ⭐', price:850, desc:'Aromatic rice, topped with raisins, cashews, onions and served with chicken and pickles.', image:IMG.bir },
    { id:'rd-2', category:'rice', name:'Beef Biryani ⭐', price:1000, desc:'Traditional flavourful rice, blend of swahili and indian spices, served with beef, pickles & a banana.', image:IMG.bir },
    { id:'rd-3', category:'rice', name:'Beef Pilau (Friday Special)', price:850, desc:'A comforting lightly spiced rice dish, served with beef and pickles.', image:IMG.bir },
    { id:'rd-4', category:'rice', name:'Mandhi (Pre-order, min 5 ptn)', price:1200, desc:'Aromatic basmati rice infused with traditional spices and served with tender flavorful meat. A Middle Eastern classic.', image:IMG.bir },
    { id:'rd-5', category:'rice', name:'Vegetable Rice', price:300, desc:'Plain white rice, with vegetables.', image:IMG.bir },
    { id:'rd-6', category:'rice', name:'Plain Rice', price:250, desc:'Plain basmati rice.', image:IMG.bir },
    { id:'rd-7', category:'rice', name:'Chinese Rice', price:400, desc:'Oriental chinese rice with chicken and vegetables.', image:IMG.bir },
    { id:'rd-8', category:'rice', name:'Coconut Rice', price:300, desc:'An aromatic coconut flavored rice.', image:IMG.bir },

    // Coastal Dishes
    { id:'cd-1', category:'coastal', name:'A Kenyan Fusion', price:2000, desc:'Ugali or rice, greens, kuku choma or nyama choma, kachumbari, a bowl of curry.', image:IMG.gall1 },
    { id:'cd-2', category:'coastal', name:'Swahili Fried Beef', price:1300, desc:'Tender beef sautéed in fried onions. Served with coconut rice, spinach or kachumbari.', image:IMG.gall1 },
    { id:'cd-3', category:'coastal', name:'Swahili Fried Mutton', price:1500, desc:'Tender mutton sautéed in fried onions. Served with coconut rice, spinach or kachumbari.', image:IMG.gall1 },
    { id:'cd-4', category:'coastal', name:'Mboga / Mchicha (Plain)', price:250, desc:'Spinach or mchicha cooked plain style.', image:IMG.gall1 },
    { id:'cd-5', category:'coastal', name:'Mboga / Mchicha (Coconut)', price:300, desc:'Spinach or mchicha cooked in coconut cream.', image:IMG.gall1 },
    { id:'cd-6', category:'coastal', name:'Mboga / Mchicha (Cream)', price:300, desc:'Spinach or mchicha cooked in cream sauce.', image:IMG.gall1 },

    // Curries
    { id:'cu-1', category:'curries', name:'Creamy Coastal Fish Curry', price:1500, desc:'Fresh fish cooked in coconut, served with plain rice and greens.', image:IMG.bir },
    { id:'cu-2', category:'curries', name:'Prawn Curry', price:2700, desc:'Fresh spicy prawns cooked in a coconut gravy served with coconut rice and steamed vegetables.', image:IMG.bir },
    { id:'cu-3', category:'curries', name:'Butter Chicken Masala', price:1200, desc:'Boneless chicken cubes cooked in a spicy creamy sauce. Served with coconut rice or naan bread.', image:IMG.bir },
    { id:'cu-4', category:'curries', name:'Royal Prawn Masala 🌶️', price:2500, desc:'Signature dish. Queen prawns deliciously cooked in a spicy fusion bursting with flavor. Served with rice or naan bread.', image:IMG.bir },

    // Pasta
    { id:'pa-1', category:'pasta', name:'Chefroyale Classic Bolognese', price:1500, desc:'Spaghetti tossed in a rich, slow-simmered minced beef and tomato sauce, finished with Parmesan cheese and fresh herbs.', image:IMG.gall3 },
    { id:'pa-2', category:'pasta', name:'Royale Alfredo', price:1650, desc:'Penne pasta coated in a creamy Parmesan Alfredo sauce, blended with garlic, butter, and herbs for a smooth, indulgent finish.', image:IMG.gall3 },
    { id:'pa-3', category:'pasta', name:'Coastal Seafood Pasta', price:2000, desc:'Penne or Spaghetti pasta tossed with prawns or calamari, in a creamy coastal garlic sauce, finished with fresh herbs and Parmesan.', image:IMG.gall3 },

    // Seafood
    { id:'sf-1', category:'seafood', name:'Fish (Fried/Choma)', price:1250, desc:'Fresh fish from our coast, perfectly seasoned and fried/grilled. Served with ugali and kachumbari.', image:IMG.hero },
    { id:'sf-2', category:'seafood', name:'Samaki Wa Kupaka (Preorder)', price:2500, desc:'Fresh fish from our coast, perfectly seasoned and grilled, coated in coconut. Served with fries and salad.', image:IMG.hero },
    { id:'sf-3', category:'seafood', name:'Fish & Chips', price:1500, desc:'Fresh fish fillet fried in batter or grilled, served with chips and a dip.', image:IMG.hero },
    { id:'sf-4', category:'seafood', name:'Sizzling Prawns 🌶️', price:1500, desc:'Fresh spiced prawns served hot and sizzling. Bursting with flavor!', image:IMG.hero },
    { id:'sf-5', category:'seafood', name:'Seafood Platter', price:6500, desc:'A mix of grilled seafood — perfectly marinated prawns, calamari, octopus and fish. Served with fries, rice and sweet corn.', image:IMG.hero },

    // Mains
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

    // Vegetarian
    { id:'vg-1', category:'vegetarian', name:'Stir Fry Veg', price:550, desc:'A colorful mix of vegetables, thinly sliced and cooked in bursting flavours. Crispy and fresh!', image:IMG.gall3 },
    { id:'vg-2', category:'vegetarian', name:'Bombay Mix Veg 🌶️', price:400, desc:'A colorful mix of vegetables, finely cubed and cooked in Indian spices, bursting in flavours.', image:IMG.gall3 },
    { id:'vg-3', category:'vegetarian', name:'Daal Curry', price:400, desc:'A comforting and aromatic dish made from lentils, cooked to creamy perfection with a blend of spices.', image:IMG.gall3 },
    { id:'vg-4', category:'vegetarian', name:'Naan Bread (Plain)', price:200, desc:'A soft and fluffy bread, with a deliciously complex flavor.', image:IMG.gall3 },
    { id:'vg-5', category:'vegetarian', name:'Naan Bread (Butter / Garlic)', price:250, desc:'A soft and fluffy bread, brushed with butter or garlic (your choice).', image:IMG.gall3 },

    // Desserts & Cakes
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

    // Beverages
    { id:'bv-1', category:'beverages', name:'Espresso', price:200, desc:'Hot Espresso — Regular KES 200 • Large KES 250.', image:IMG.vip },
    { id:'bv-2', category:'beverages', name:'Cappuccino', price:300, desc:'Hot Cappuccino — Regular KES 300 • Large KES 400.', image:IMG.vip },
    { id:'bv-3', category:'beverages', name:'Latte', price:300, desc:'Hot Latte — Regular KES 300 • Large KES 400.', image:IMG.vip },
    { id:'bv-4', category:'beverages', name:'Mocha', price:320, desc:'Hot Mocha — Regular KES 320 • Large KES 450.', image:IMG.vip },
    { id:'bv-5', category:'beverages', name:'Americano', price:280, desc:'Hot Americano — Regular KES 280 • Large KES 320.', image:IMG.vip },
    { id:'bv-6', category:'beverages', name:'Arabic Coffee', price:150, desc:'Traditional Arabic Coffee — Regular KES 150 • Large KES 200.', image:IMG.vip },
    { id:'bv-7', category:'beverages', name:'Matcha', price:350, desc:'Hot Matcha — Regular KES 350 • Large KES 450.', image:IMG.vip },
    { id:'bv-8', category:'beverages', name:'Cortado', price:250, desc:'Hot Cortado — Regular KES 250 • Large KES 300.', image:IMG.vip },
    { id:'bv-9', category:'beverages', name:'Iced Latte', price:400, desc:'Iced Latte — Regular KES 400 • Large KES 450.', image:IMG.vip },
    { id:'bv-10', category:'beverages', name:'Iced Matcha', price:400, desc:'Iced Matcha — Regular KES 400 • Large KES 450.', image:IMG.vip },
    { id:'bv-11', category:'beverages', name:'Coffee Frappe', price:400, desc:'Iced Coffee Frappe — Regular KES 400 • Large KES 450.', image:IMG.vip },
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

    // Kids Menu
    { id:'kd-1', category:'kids', name:'Mini Shawarma & Fries', price:250, desc:'A kid-sized shawarma wrap served with fries.', image:IMG.gall3 },
    { id:'kd-2', category:'kids', name:'Classic Beef Burger & Fries', price:700, desc:'A classic beef burger served with fries — kids love it!', image:IMG.hero },
    { id:'kd-3', category:'kids', name:'Crispy Drumstick & Fries', price:300, desc:'A crispy fried drumstick served with fries.', image:IMG.hero },
    { id:'kd-4', category:'kids', name:'Chicken Tenders & Fries', price:500, desc:'Crunchy chicken tenders served with fries.', image:IMG.hero },
    { id:'kd-5', category:'kids', name:'Grilled Chicken Wrap & Fries', price:500, desc:'A grilled chicken wrap served with fries.', image:IMG.hero }
  ];

  // --- 7. CUSTOMIZER OPTION DEFINITIONS ---
  function makeSizeOptions(regularPrice, largePrice) {
    return [{
      name: 'Size',
      multi: false,
      choices: [
        { label: 'Regular', delta: 0 },
        { label: `Large (+KES ${(largePrice - regularPrice).toLocaleString()})`, shortLabel: 'Large', delta: largePrice - regularPrice }
      ]
    }];
  }

  const itemOptionDefinitions = {
    'eb-2': [{ name: 'Toppings', multi: true, choices: ['Tomato', 'Onions', 'Bell Peppers', 'Green Chilli'].map(l => ({ label: l, delta: 0 })) }],
    'eb-4': [{ name: 'Toppings', multi: true, choices: ['Tomato', 'Onions', 'Bell Peppers', 'Green Chilli'].map(l => ({ label: l, delta: 0 })) }],
    'eb-11': [{ name: 'Topping', multi: false, choices: ['Fresh Fruit & Honey', 'Chocolate Syrup', 'Honey Only'].map(l => ({ label: l, delta: 0 })) }],
    'sb-8': [{ name: 'Filling', multi: false, choices: ['Chicken', 'Vegetable'].map(l => ({ label: l, delta: 0 })) }],
    'bsp-2': [{ name: 'Accompaniment', multi: false, choices: ['1 Chapati', '2 Toast Bread'].map(l => ({ label: l, delta: 0 })) }],
    'pz-9': [{ name: 'Pizza Selection', multi: false, choices: ['Margherita', 'Peri-Peri', 'Beef Lover', 'Royale Hawaiian', 'Royale Supreme', 'Veggie Pizza'].map(l => ({ label: l, delta: 0 })) }],
    'cd-1': [
      { name: 'Base', multi: false, choices: ['Ugali', 'Rice'].map(l => ({ label: l, delta: 0 })) },
      { name: 'Grill Choice', multi: false, choices: ['Kuku Choma', 'Nyama Choma'].map(l => ({ label: l, delta: 0 })) }
    ],
    'cd-2': [{ name: 'Green Side', multi: false, choices: ['Spinach', 'Kachumbari'].map(l => ({ label: l, delta: 0 })) }],
    'cd-3': [{ name: 'Green Side', multi: false, choices: ['Spinach', 'Kachumbari'].map(l => ({ label: l, delta: 0 })) }],
    'cu-3': [{ name: 'Accompaniment', multi: false, choices: ['Coconut Rice', 'Naan Bread'].map(l => ({ label: l, delta: 0 })) }],
    'cu-4': [{ name: 'Accompaniment', multi: false, choices: ['Rice', 'Naan Bread'].map(l => ({ label: l, delta: 0 })) }],
    'pa-3': [
      { name: 'Pasta Type', multi: false, choices: ['Penne', 'Spaghetti'].map(l => ({ label: l, delta: 0 })) },
      { name: 'Seafood', multi: false, choices: ['Prawns', 'Calamari'].map(l => ({ label: l, delta: 0 })) }
    ],
    'sf-1': [{ name: 'Preparation', multi: false, choices: ['Fried', 'Choma (Grilled)'].map(l => ({ label: l, delta: 0 })) }],
    'sf-3': [{ name: 'Preparation', multi: false, choices: ['Fried in Batter', 'Grilled'].map(l => ({ label: l, delta: 0 })) }],
    'mn-6': [{ name: 'Sauce', multi: false, choices: ['Mushroom Sauce', 'Barbecue Sauce'].map(l => ({ label: l, delta: 0 })) }],
    'mn-7': [{ name: 'Sauce', multi: false, choices: ['Mushroom Sauce', 'Barbecue Sauce'].map(l => ({ label: l, delta: 0 })) }],
    'vg-5': [{ name: 'Brush Style', multi: false, choices: ['Garlic', 'Butter'].map(l => ({ label: l, delta: 0 })) }],
    'ds-1': [{ name: 'Flavor', multi: false, choices: ['Lotus', 'Pistachio', 'Strawberry', 'Blueberry'].map(l => ({ label: l, delta: 0 })) }],
    'ds-3': [{ name: 'Topping', multi: false, choices: ['Chocolate Sauce', 'White Choc Sauce', 'Strawberries'].map(l => ({ label: l, delta: 0 })) }],
    'ds-4': [{ name: 'Flavor', multi: false, choices: ['Vanilla', 'Chocolate', 'Strawberry'].map(l => ({ label: l, delta: 0 })) }],
    'ds-7': [{ name: 'Flavor', multi: false, choices: ['Blackforest', 'Chocolate', 'Vanilla'].map(l => ({ label: l, delta: 0 })) }],
    'ds-10': [{ name: 'Flavor', multi: false, choices: ['Blackforest', 'Chocolate', 'Vanilla'].map(l => ({ label: l, delta: 0 })) }],
    'bv-1': makeSizeOptions(200, 250),
    'bv-2': makeSizeOptions(300, 400),
    'bv-3': makeSizeOptions(300, 400),
    'bv-4': makeSizeOptions(320, 450),
    'bv-5': makeSizeOptions(280, 320),
    'bv-6': makeSizeOptions(150, 200),
    'bv-7': makeSizeOptions(350, 450),
    'bv-8': makeSizeOptions(250, 300),
    'bv-9': makeSizeOptions(400, 450),
    'bv-10': makeSizeOptions(400, 450),
    'bv-11': makeSizeOptions(400, 450),
    'bv-31': [{ name: 'Flavor', multi: false, choices: ['Coca-Cola', 'Fanta Orange', 'Sprite', 'Stoney', 'Krest'].map(l => ({ label: l, delta: 0 })) }]
  };

  const signatureIds = new Set(['bc-1', 'rd-2', 'bg-1', 'pz-6', 'cu-4', 'sf-5', 'rd-1', 'bv-12', 'bv-19', 'mn-3', 'ds-1']);
  const vegIds = new Set(['eb-1', 'eb-2', 'eb-3', 'eb-4', 'eb-5', 'eb-8', 'eb-9', 'eb-11', 'sb-1', 'sb-2', 'sb-6', 'sb-9', 'sb-11', 'sb-12', 'sb-13', 'sal-1', 'bg-5', 'pz-2', 'pz-7', 'rd-5', 'rd-6', 'rd-8', 'cd-4', 'cd-5', 'cd-6']);

  function getItemTags(item) {
    const isSignature = signatureIds.has(item.id) || item.name.includes('⭐');
    const isSpicy = item.name.includes('🌶️') || /\b(spicy|peri peri|chilli|masala)\b/i.test(item.desc);
    const isVeg = item.category === 'vegetarian' || vegIds.has(item.id);
    const isPreorder = /pre-?order|in advance/i.test(item.name + ' ' + item.desc);
    const isCustomizable = Boolean(itemOptionDefinitions[item.id]);
    return { isSignature, isSpicy, isVeg, isPreorder, isCustomizable };
  }

  // --- 8. PERSISTENT CART STATE ---
  const STORAGE_KEY = 'chef_royale_cart_v2';
  const orderMeta = {
    mode: 'Delivery',
    customerName: '',
    customerLocation: '',
    notes: ''
  };
  let cartEntries = {}; // { key: { key, id, qty, variantLabel, unitPrice, note } }

  function loadPersistedOrder() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.entries && typeof parsed.entries === 'object') {
          cartEntries = parsed.entries;
        }
        if (parsed.meta && typeof parsed.meta === 'object') {
          Object.assign(orderMeta, parsed.meta);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  function savePersistedOrder() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        entries: cartEntries,
        meta: orderMeta
      }));
    } catch {
      // Ignore storage errors
    }
  }

  function getItemQtyTotal(itemId) {
    return Object.values(cartEntries)
      .filter(entry => entry.id === itemId)
      .reduce((sum, entry) => sum + entry.qty, 0);
  }

  function getDefaultVariant(item) {
    const groups = itemOptionDefinitions[item.id];
    if (!groups) return { label: '', unitPrice: item.price };
    const parts = [];
    let price = item.price;
    groups.forEach(group => {
      if (!group.multi && group.choices.length > 0) {
        const first = group.choices[0];
        parts.push(first.shortLabel || first.label);
        price += first.delta || 0;
      }
    });
    return { label: parts.join(' • '), unitPrice: price };
  }

  function addCartItem(itemId, qty = 1, variantLabel = '', unitPrice = null, note = '') {
    const item = menuData.find(m => m.id === itemId);
    if (!item) return;
    const resolvedPrice = unitPrice ?? item.price;
    const cleanNote = note.trim();
    const key = `${itemId}::${variantLabel}::${cleanNote}`;

    if (cartEntries[key]) {
      cartEntries[key].qty += qty;
    } else {
      cartEntries[key] = {
        key,
        id: itemId,
        qty,
        variantLabel,
        unitPrice: resolvedPrice,
        note: cleanNote
      };
    }

    updateCart(true);
    renderCurrentMenuView();
    const variantSuffix = variantLabel ? ` (${variantLabel})` : '';
    showToast(`✓ Added ${item.name}${variantSuffix}`);
  }

  function adjustDefaultCartItem(itemId, delta) {
    const matching = Object.values(cartEntries).filter(e => e.id === itemId);
    if (matching.length === 0 && delta > 0) {
      const item = menuData.find(m => m.id === itemId);
      const def = getDefaultVariant(item);
      addCartItem(itemId, delta, def.label, def.unitPrice, '');
      return;
    }
    if (matching.length === 0) return;
    // Adjust most recently added or default entry
    const target = matching[matching.length - 1];
    target.qty += delta;
    if (target.qty <= 0) {
      delete cartEntries[target.key];
    }
    updateCart(delta > 0);
    renderCurrentMenuView();
  }

  // --- 9. SIGNATURE SPOTLIGHT RENDER ---
  const spotlightIds = ['bc-1', 'rd-2', 'bg-1', 'pz-6', 'cu-4', 'sf-5'];
  const spotlightGrid = document.getElementById('signatureSpotlightGrid');

  function cleanDishTitle(name) {
    return String(name ?? '').replace(/\s*[⭐🌶️]+\s*/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function renderSignatureSpotlight() {
    if (!spotlightGrid) return;
    spotlightGrid.innerHTML = '';
    spotlightIds.forEach(id => {
      const item = menuData.find(m => m.id === id);
      if (!item) return;
      const tags = getItemTags(item);
      const miniBadges = [];
      if (tags.isSignature) miniBadges.push('<span class="spotlight-mini-badge">⭐ Signature</span>');
      if (tags.isSpicy) miniBadges.push('<span class="spotlight-mini-badge">🌶️ Spicy</span>');

      const card = document.createElement('div');
      card.className = 'spotlight-card';
      card.innerHTML = `
        <img src="${item.image}" alt="${escapeHtml(cleanDishTitle(item.name))}" class="spotlight-card-img" loading="lazy">
        <div class="spotlight-card-body">
          ${miniBadges.length ? `<div class="spotlight-badge-row">${miniBadges.join('')}</div>` : ''}
          <div class="spotlight-card-top">
            <span class="spotlight-card-title">${escapeHtml(cleanDishTitle(item.name))}</span>
            <span class="spotlight-card-price">KES ${item.price.toLocaleString()}</span>
          </div>
          <div class="spotlight-card-actions">
            <button type="button" class="spotlight-add-btn" data-spotlight-id="${item.id}">
              ${itemOptionDefinitions[item.id] ? 'Customize / Add' : '+ Quick Add'}
            </button>
          </div>
        </div>
      `;
      card.addEventListener('click', (e) => {
        if (e.target.closest('.spotlight-add-btn') && !itemOptionDefinitions[item.id]) {
          addCartItem(item.id, 1);
          return;
        }
        openDishModal(item.id);
      });
      spotlightGrid.appendChild(card);
    });
  }

  // --- 10. MENU STATE, FILTERING & RENDERING ---
  const menuSidebar = document.getElementById('menuSidebar');
  const menuCategoryHeader = document.getElementById('menuCategoryHeader');
  const menuContainer = document.getElementById('menuGrid');
  const menuFilterChips = document.getElementById('menuFilterChips');
  const menuSearchInput = document.getElementById('menuSearchInput');
  const menuSearchClear = document.getElementById('menuSearchClear');
  const menuAttrBtns = document.querySelectorAll('#menuAttributeFilters .attr-pill');

  const filterChipsData = [
    { id: 'all', label: 'Browse All', emoji: '✨', cats: null, defaultCat: 'english-breakfast' },
    { id: 'breakfast', label: 'Breakfast', emoji: '🍳', cats: ['english-breakfast', 'swahili-breakfast', 'breakfast-specials', 'breakfast-combos'] },
    { id: 'burgers-pizza', label: 'Burgers & Pizza', emoji: '🍕', cats: ['burgers', 'pizza'] },
    { id: 'rice-coastal', label: 'Rice & Coastal', emoji: '🍚', cats: ['rice', 'coastal'] },
    { id: 'curries-seafood', label: 'Curries & Seafood', emoji: '🦐', cats: ['curries', 'seafood'] },
    { id: 'mains', label: 'Mains & Grills', emoji: '🍽️', cats: ['mains', 'pasta', 'salads', 'sandwiches'] },
    { id: 'veg', label: 'Vegetarian', emoji: '🥦', cats: ['vegetarian'] },
    { id: 'desserts', label: 'Desserts & Cakes', emoji: '🍰', cats: ['desserts'] },
    { id: 'beverages', label: 'Beverages', emoji: '☕', cats: ['beverages'] },
    { id: 'kids', label: 'Kids Menu', emoji: '👦', cats: ['kids'] }
  ];

  const menuState = {
    activeCategory: 'english-breakfast',
    activeGroupId: 'all',
    searchQuery: '',
    activeAttr: 'all'
  };

  function buildSidebar() {
    if (!menuSidebar) return;
    menuSidebar.innerHTML = '';
    categories.forEach(cat => {
      const count = menuData.filter(m => m.category === cat.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-cat-btn' + (cat.id === menuState.activeCategory ? ' active' : '');
      btn.dataset.category = cat.id;
      btn.innerHTML = `
        <span class="menu-cat-btn-left"><span>${cat.emoji}</span> <span>${escapeHtml(cat.label)}</span></span>
        <span class="menu-cat-count">${count}</span>
      `;
      btn.addEventListener('click', () => {
        menuState.activeCategory = cat.id;
        menuState.activeGroupId = 'all';
        menuState.searchQuery = '';
        if (menuSearchInput) menuSearchInput.value = '';
        if (menuSearchClear) menuSearchClear.classList.remove('visible');
        syncFilterChipUI('all');
        syncSidebarUI(cat.id);
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        renderCurrentMenuView();
      });
      menuSidebar.appendChild(btn);
    });
  }

  function buildFilterChips() {
    if (!menuFilterChips) return;
    menuFilterChips.innerHTML = '';
    filterChipsData.forEach(chip => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-chip' + (chip.id === menuState.activeGroupId ? ' active' : '');
      btn.dataset.groupId = chip.id;
      btn.innerHTML = `<span>${chip.emoji}</span> ${escapeHtml(chip.label)}`;
      btn.addEventListener('click', () => {
        menuState.activeGroupId = chip.id;
        if (chip.cats && chip.cats.length > 0) {
          menuState.activeCategory = chip.cats[0];
        }
        syncFilterChipUI(chip.id);
        syncSidebarUI(menuState.activeCategory);
        renderCurrentMenuView();
      });
      menuFilterChips.appendChild(btn);
    });
  }

  function syncFilterChipUI(groupId) {
    document.querySelectorAll('.filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.groupId === groupId);
    });
  }

  function syncSidebarUI(categoryId) {
    document.querySelectorAll('.menu-cat-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.category === categoryId);
    });
  }

  function createMenuCardElement(item, showCategoryBadge = false) {
    const qtyTotal = getItemQtyTotal(item.id);
    const tags = getItemTags(item);
    const cat = categories.find(c => c.id === item.category);

    const badgePills = [];
    if (showCategoryBadge && cat) {
      badgePills.push(`<span class="menu-tag-badge tag-cat">${cat.emoji} ${escapeHtml(cat.label)}</span>`);
    }
    if (tags.isSignature) badgePills.push(`<span class="menu-tag-badge">⭐ Chef's Pick</span>`);
    if (tags.isSpicy) badgePills.push(`<span class="menu-tag-badge tag-spicy">🌶️ Spicy</span>`);
    if (tags.isVeg) badgePills.push(`<span class="menu-tag-badge tag-veg">🥦 Veg</span>`);
    if (tags.isPreorder) badgePills.push(`<span class="menu-tag-badge">⏱ Pre-Order</span>`);

    const card = document.createElement('div');
    card.className = 'menu-card';
    card.innerHTML = `
      <button type="button" class="menu-card-media-btn" data-open-dish="${item.id}" aria-label="View details and customize ${escapeHtml(item.name)}">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="menu-card-img" loading="lazy">
        <span class="menu-card-quickview-pill">${tags.isCustomizable ? 'Customize & View' : 'Quick View'}</span>
      </button>
      <div class="menu-card-content">
        ${badgePills.length ? `<div class="menu-card-badges">${badgePills.join('')}</div>` : ''}
        <div class="menu-card-header">
          <h3 class="menu-card-title" data-open-dish="${item.id}">${escapeHtml(cleanDishTitle(item.name))}</h3>
          <span class="menu-card-price">KES ${item.price.toLocaleString()}</span>
        </div>
        <p class="menu-card-desc">${escapeHtml(item.desc)}</p>
        <div class="menu-card-footer">
          ${qtyTotal > 0 ? `
            <div class="qty-control">
              <button type="button" class="qty-btn dec-btn" data-id="${item.id}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">—</button>
              <span class="qty-val">${qtyTotal}</span>
              <button type="button" class="qty-btn inc-btn" data-id="${item.id}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
            </div>
            ${tags.isCustomizable ? `<button type="button" class="btn-customize-chip" data-open-dish="${item.id}">Options</button>` : ''}
          ` : `
            <button type="button" class="btn-add-to-cart" data-id="${item.id}">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
              Add to Order
            </button>
            ${tags.isCustomizable ? `<button type="button" class="btn-customize-chip" data-open-dish="${item.id}">Customize</button>` : ''}
          `}
        </div>
      </div>
    `;
    return card;
  }

  function renderCurrentMenuView() {
    if (!menuContainer || !menuCategoryHeader) return;

    const query = menuState.searchQuery.trim().toLowerCase();
    const attr = menuState.activeAttr;
    const activeGroup = filterChipsData.find(g => g.id === menuState.activeGroupId);

    const matchesAttr = (item) => {
      if (attr === 'all') return true;
      const t = getItemTags(item);
      if (attr === 'signature') return t.isSignature;
      if (attr === 'spicy') return t.isSpicy;
      if (attr === 'veg') return t.isVeg;
      if (attr === 'under500') return item.price <= 500;
      if (attr === 'customizable') return t.isCustomizable;
      return true;
    };

    const matchesQuery = (item) => {
      if (!query) return true;
      const cat = categories.find(c => c.id === item.category);
      const haystack = `${item.name} ${item.desc} ${cat ? cat.label : ''}`.toLowerCase();
      return haystack.includes(query);
    };

    menuContainer.innerHTML = '';

    // Mode A: Global search or attribute filter active
    if (query.length > 0 || attr !== 'all') {
      const matched = menuData.filter(item => matchesAttr(item) && matchesQuery(item));
      const filterName = query
        ? `Search: "${menuState.searchQuery.trim()}"`
        : document.querySelector(`#menuAttributeFilters .attr-pill[data-attr="${attr}"]`)?.textContent || 'Filtered Dishes';

      menuCategoryHeader.innerHTML = `
        <div class="menu-category-title-group">
          <span class="cat-emoji">🔍</span>
          <h3>${escapeHtml(filterName)}</h3>
        </div>
        <span class="menu-category-meta">${matched.length} dish${matched.length === 1 ? '' : 'es'} found</span>
      `;

      if (matched.length === 0) {
        menuContainer.innerHTML = `
          <div class="menu-empty-state">
            <h4>No matching dishes found</h4>
            <p>Try clearing your search or switching to another dietary filter.</p>
            <button type="button" class="btn btn-secondary" id="resetMenuFiltersBtn">Show Full Menu</button>
          </div>
        `;
        document.getElementById('resetMenuFiltersBtn')?.addEventListener('click', resetMenuFilters);
      } else {
        matched.forEach(item => menuContainer.appendChild(createMenuCardElement(item, true)));
      }
      attachMenuCardEvents();
      return;
    }

    // Mode B: Multi-category quick filter group
    if (activeGroup && activeGroup.cats && activeGroup.cats.length > 1) {
      const groupItems = menuData.filter(item => activeGroup.cats.includes(item.category));
      menuCategoryHeader.innerHTML = `
        <div class="menu-category-title-group">
          <span class="cat-emoji">${activeGroup.emoji}</span>
          <h3>${escapeHtml(activeGroup.label)}</h3>
        </div>
        <span class="menu-category-meta">${groupItems.length} dishes across ${activeGroup.cats.length} sections</span>
      `;

      activeGroup.cats.forEach(catId => {
        const catObj = categories.find(c => c.id === catId);
        const catItems = groupItems.filter(i => i.category === catId);
        if (!catObj || catItems.length === 0) return;

        const heading = document.createElement('div');
        heading.className = 'menu-group-heading';
        heading.innerHTML = `${catObj.emoji} ${escapeHtml(catObj.label)} <span>${catItems.length} items</span>`;
        menuContainer.appendChild(heading);

        catItems.forEach(item => menuContainer.appendChild(createMenuCardElement(item, false)));
      });

      attachMenuCardEvents();
      return;
    }

    // Mode C: Single selected category
    const targetCategoryId = activeGroup && activeGroup.cats && activeGroup.cats.length === 1
      ? activeGroup.cats[0]
      : menuState.activeCategory;

    const cat = categories.find(c => c.id === targetCategoryId) || categories[0];
    const items = menuData.filter(item => item.category === cat.id);

    menuCategoryHeader.innerHTML = `
      <div class="menu-category-title-group">
        <span class="cat-emoji">${cat.emoji}</span>
        <h3>${escapeHtml(cat.label)}</h3>
      </div>
      <span class="menu-category-meta">${items.length} dishes</span>
    `;

    items.forEach(item => menuContainer.appendChild(createMenuCardElement(item, false)));
    attachMenuCardEvents();
  }

  function resetMenuFilters() {
    menuState.searchQuery = '';
    menuState.activeAttr = 'all';
    menuState.activeGroupId = 'all';
    if (menuSearchInput) menuSearchInput.value = '';
    if (menuSearchClear) menuSearchClear.classList.remove('visible');
    menuAttrBtns.forEach(b => b.classList.toggle('active', b.dataset.attr === 'all'));
    syncFilterChipUI('all');
    renderCurrentMenuView();
  }

  function attachMenuCardEvents() {
    if (!menuContainer) return;
    menuContainer.querySelectorAll('.btn-add-to-cart').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const item = menuData.find(m => m.id === id);
        if (!item) return;
        const def = getDefaultVariant(item);
        addCartItem(id, 1, def.label, def.unitPrice, '');
      });
    });

    menuContainer.querySelectorAll('.inc-btn').forEach(btn => {
      btn.addEventListener('click', () => adjustDefaultCartItem(btn.dataset.id, 1));
    });

    menuContainer.querySelectorAll('.dec-btn').forEach(btn => {
      btn.addEventListener('click', () => adjustDefaultCartItem(btn.dataset.id, -1));
    });

    menuContainer.querySelectorAll('[data-open-dish]').forEach(el => {
      el.addEventListener('click', () => openDishModal(el.dataset.openDish));
    });
  }

  if (menuSearchInput) {
    menuSearchInput.addEventListener('input', () => {
      menuState.searchQuery = menuSearchInput.value;
      if (menuSearchClear) {
        menuSearchClear.classList.toggle('visible', menuState.searchQuery.trim().length > 0);
      }
      renderCurrentMenuView();
    });
  }

  if (menuSearchClear) {
    menuSearchClear.addEventListener('click', () => {
      menuState.searchQuery = '';
      if (menuSearchInput) {
        menuSearchInput.value = '';
        menuSearchInput.focus();
      }
      menuSearchClear.classList.remove('visible');
      renderCurrentMenuView();
    });
  }

  menuAttrBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      menuState.activeAttr = btn.dataset.attr;
      menuAttrBtns.forEach(b => b.classList.toggle('active', b === btn));
      renderCurrentMenuView();
    });
  });

  // Hero quick shortcuts
  document.querySelectorAll('[data-jump-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const catId = btn.dataset.jumpCat;
      menuState.activeCategory = catId;
      menuState.activeGroupId = 'all';
      menuState.searchQuery = '';
      menuState.activeAttr = 'all';
      syncFilterChipUI('all');
      syncSidebarUI(catId);
      menuAttrBtns.forEach(b => b.classList.toggle('active', b.dataset.attr === 'all'));
      renderCurrentMenuView();
      document.getElementById('restaurant')?.classList.add('visible');
      document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(revealVisibleSections, 150);
    });
  });

  document.querySelectorAll('[data-select-space]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectEventSpace(btn.dataset.selectSpace, 12, 'Private Dinner Meeting');
      document.getElementById('catering')?.classList.add('visible');
      document.getElementById('catering')?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(revealVisibleSections, 150);
    });
  });

  // --- 11. DISH QUICK VIEW & CUSTOMIZER MODAL ---
  const dishModalOverlay = document.getElementById('dishModalOverlay');
  const dishModal = document.getElementById('dishModal');
  const dishModalClose = document.getElementById('dishModalClose');
  const dishModalImg = document.getElementById('dishModalImg');
  const dishModalBadges = document.getElementById('dishModalBadges');
  const dishModalCategory = document.getElementById('dishModalCategory');
  const dishModalTitle = document.getElementById('dishModalTitle');
  const dishModalPrice = document.getElementById('dishModalPrice');
  const dishModalDesc = document.getElementById('dishModalDesc');
  const dishOptionsContainer = document.getElementById('dishOptionsContainer');
  const dishItemNote = document.getElementById('dishItemNote');
  const dishModalDec = document.getElementById('dishModalDec');
  const dishModalInc = document.getElementById('dishModalInc');
  const dishModalQty = document.getElementById('dishModalQty');
  const dishModalAddBtn = document.getElementById('dishModalAddBtn');

  let activeModalItem = null;
  let activeModalQty = 1;
  let activeOptionSelections = {}; // { groupIndex: Set<choiceIndex> }

  function computeModalUnitPrice() {
    if (!activeModalItem) return 0;
    const groups = itemOptionDefinitions[activeModalItem.id] || [];
    let price = activeModalItem.price;
    groups.forEach((group, gIdx) => {
      const selectedSet = activeOptionSelections[gIdx];
      if (!selectedSet) return;
      selectedSet.forEach(cIdx => {
        const choice = group.choices[cIdx];
        if (choice && choice.delta) price += choice.delta;
      });
    });
    return price;
  }

  function updateModalPricingUI() {
    if (!activeModalItem) return;
    const unitPrice = computeModalUnitPrice();
    const total = unitPrice * activeModalQty;
    if (dishModalPrice) dishModalPrice.textContent = `KES ${unitPrice.toLocaleString()}`;
    if (dishModalQty) dishModalQty.textContent = String(activeModalQty);
    if (dishModalAddBtn) dishModalAddBtn.textContent = `Add to Order — KES ${total.toLocaleString()}`;
  }

  function renderDishModalOptions(item) {
    if (!dishOptionsContainer) return;
    dishOptionsContainer.innerHTML = '';
    activeOptionSelections = {};
    const groups = itemOptionDefinitions[item.id] || [];

    groups.forEach((group, gIdx) => {
      activeOptionSelections[gIdx] = new Set();
      if (!group.multi && group.choices.length > 0) {
        activeOptionSelections[gIdx].add(0);
      }

      const groupEl = document.createElement('div');
      groupEl.className = 'dish-opt-group';
      groupEl.innerHTML = `
        <div class="dish-opt-label">
          <strong>${escapeHtml(group.name)}</strong>
          <span>${group.multi ? 'Optional (select any)' : 'Choose 1'}</span>
        </div>
        <div class="dish-opt-chips"></div>
      `;

      const chipsBox = groupEl.querySelector('.dish-opt-chips');
      group.choices.forEach((choice, cIdx) => {
        const chipBtn = document.createElement('button');
        chipBtn.type = 'button';
        chipBtn.className = 'dish-opt-chip' + (activeOptionSelections[gIdx].has(cIdx) ? ' selected' : '');
        chipBtn.textContent = choice.label;
        chipBtn.addEventListener('click', () => {
          const set = activeOptionSelections[gIdx];
          if (group.multi) {
            if (set.has(cIdx)) set.delete(cIdx);
            else set.add(cIdx);
          } else {
            set.clear();
            set.add(cIdx);
          }
          chipsBox.querySelectorAll('.dish-opt-chip').forEach((btn, idx) => {
            btn.classList.toggle('selected', set.has(idx));
          });
          updateModalPricingUI();
        });
        chipsBox.appendChild(chipBtn);
      });

      dishOptionsContainer.appendChild(groupEl);
    });
  }

  function openDishModal(itemId) {
    const item = menuData.find(m => m.id === itemId);
    if (!item || !dishModal || !dishModalOverlay) return;

    activeModalItem = item;
    activeModalQty = 1;
    const cat = categories.find(c => c.id === item.category);
    const tags = getItemTags(item);

    if (dishModalImg) {
      dishModalImg.src = item.image;
      dishModalImg.alt = item.name;
    }
    if (dishModalCategory) {
      dishModalCategory.textContent = cat ? `${cat.emoji} ${cat.label}` : '';
    }
    if (dishModalTitle) dishModalTitle.textContent = item.name;
    if (dishModalDesc) dishModalDesc.textContent = item.desc;
    if (dishItemNote) dishItemNote.value = '';

    if (dishModalBadges) {
      const pills = [];
      if (tags.isSignature) pills.push(`<span class="menu-tag-badge">⭐ Chef's Pick</span>`);
      if (tags.isSpicy) pills.push(`<span class="menu-tag-badge tag-spicy">🌶️ Spicy</span>`);
      if (tags.isVeg) pills.push(`<span class="menu-tag-badge tag-veg">🥦 Veg</span>`);
      dishModalBadges.innerHTML = pills.join('');
    }

    renderDishModalOptions(item);
    updateModalPricingUI();

    dishModalOverlay.classList.add('active');
    dishModal.classList.add('active');
    dishModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDishModal() {
    if (!dishModal || !dishModalOverlay) return;
    dishModalOverlay.classList.remove('active');
    dishModal.classList.remove('active');
    dishModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    activeModalItem = null;
  }

  if (dishModalClose) dishModalClose.addEventListener('click', closeDishModal);
  if (dishModalOverlay) dishModalOverlay.addEventListener('click', closeDishModal);

  if (dishModalDec) {
    dishModalDec.addEventListener('click', () => {
      if (activeModalQty > 1) {
        activeModalQty--;
        updateModalPricingUI();
      }
    });
  }

  if (dishModalInc) {
    dishModalInc.addEventListener('click', () => {
      activeModalQty++;
      updateModalPricingUI();
    });
  }

  if (dishModalAddBtn) {
    dishModalAddBtn.addEventListener('click', () => {
      if (!activeModalItem) return;
      const groups = itemOptionDefinitions[activeModalItem.id] || [];
      const chosenParts = [];
      groups.forEach((group, gIdx) => {
        const set = activeOptionSelections[gIdx];
        if (!set || set.size === 0) return;
        const labels = Array.from(set).map(cIdx => {
          const ch = group.choices[cIdx];
          return ch.shortLabel || ch.label;
        });
        if (group.multi) {
          chosenParts.push(`${group.name}: ${labels.join(', ')}`);
        } else {
          chosenParts.push(labels[0]);
        }
      });
      const variantLabel = chosenParts.join(' • ');
      const unitPrice = computeModalUnitPrice();
      const note = dishItemNote ? dishItemNote.value.trim() : '';
      addCartItem(activeModalItem.id, activeModalQty, variantLabel, unitPrice, note);
      closeDishModal();
    });
  }

  // --- 12. CART DRAWER, UPSELLS & WHATSAPP ORDER GENERATOR ---
  const floatingBar = document.getElementById('floatingCartBar');
  const cartBadge = document.getElementById('cartBadge');
  const cartTotalPrice = document.getElementById('cartTotalPrice');
  const cartTotalCount = document.getElementById('cartTotalCount');
  const btnOpenCart = document.getElementById('btnOpenCart');
  const cartBarTrigger = document.getElementById('cartBarTrigger');
  const headerCartBtn = document.getElementById('headerCartBtn');
  const headerCartCount = document.getElementById('headerCartCount');

  const cartModalOverlay = document.getElementById('cartModalOverlay');
  const cartModalDrawer = document.getElementById('cartModalDrawer');
  const btnCloseCart = document.getElementById('btnCloseCart');
  const btnClearCart = document.getElementById('btnClearCart');
  const cartModalItems = document.getElementById('cartModalItems');
  const cartNotesInput = document.getElementById('cartNotesInput');
  const cartCustomerName = document.getElementById('cartCustomerName');
  const cartCustomerLocation = document.getElementById('cartCustomerLocation');
  const serviceModeBtns = document.querySelectorAll('.service-mode-btn');
  const cartUpsellList = document.getElementById('cartUpsellList');
  const cartModalSubtotal = document.getElementById('cartModalSubtotal');
  const btnCopyCartOrder = document.getElementById('btnCopyCartOrder');
  const btnCartWhatsAppCheckout = document.getElementById('btnCartWhatsAppCheckout');

  function openCartModal() {
    if (Object.keys(cartEntries).length === 0) {
      showToast('Select a dish from our menu to start your order');
      document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (cartModalOverlay) cartModalOverlay.classList.add('active');
    if (cartModalDrawer) {
      cartModalDrawer.classList.add('active');
      cartModalDrawer.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeCartModal() {
    if (cartModalOverlay) cartModalOverlay.classList.remove('active');
    if (cartModalDrawer) {
      cartModalDrawer.classList.remove('active');
      cartModalDrawer.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  if (btnOpenCart) btnOpenCart.addEventListener('click', openCartModal);
  if (cartBarTrigger) {
    cartBarTrigger.addEventListener('click', openCartModal);
    cartBarTrigger.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCartModal();
      }
    });
  }
  if (headerCartBtn) headerCartBtn.addEventListener('click', openCartModal);
  if (btnCloseCart) btnCloseCart.addEventListener('click', closeCartModal);
  if (cartModalOverlay) cartModalOverlay.addEventListener('click', closeCartModal);

  if (btnClearCart) {
    btnClearCart.addEventListener('click', () => {
      cartEntries = {};
      updateCart();
      renderCurrentMenuView();
      showToast('Order cleared');
    });
  }

  function syncLocationPlaceholder() {
    if (!cartCustomerLocation) return;
    if (orderMeta.mode === 'Delivery') {
      cartCustomerLocation.placeholder = 'Delivery area (e.g. Kizingo, Nyali)';
    } else if (orderMeta.mode === 'Takeaway / Pickup') {
      cartCustomerLocation.placeholder = 'Pickup time (e.g. 1:30 PM)';
    } else {
      cartCustomerLocation.placeholder = 'Arrival time & guests (e.g. 7:30 PM, 4)';
    }
  }

  serviceModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      orderMeta.mode = btn.dataset.mode;
      serviceModeBtns.forEach(b => b.classList.toggle('active', b === btn));
      syncLocationPlaceholder();
      savePersistedOrder();
      generateWhatsAppOrderText();
    });
  });

  if (cartNotesInput) {
    cartNotesInput.addEventListener('input', () => {
      orderMeta.notes = cartNotesInput.value;
      savePersistedOrder();
      generateWhatsAppOrderText();
    });
  }

  if (cartCustomerName) {
    cartCustomerName.addEventListener('input', () => {
      orderMeta.customerName = cartCustomerName.value;
      savePersistedOrder();
      generateWhatsAppOrderText();
    });
  }

  if (cartCustomerLocation) {
    cartCustomerLocation.addEventListener('input', () => {
      orderMeta.customerLocation = cartCustomerLocation.value;
      savePersistedOrder();
      generateWhatsAppOrderText();
    });
  }

  const upsellCandidates = ['sb-3', 'bv-15', 'bv-19', 'ds-1', 'bv-32'];
  function renderCartUpsells() {
    if (!cartUpsellList) return;
    const inCartIds = new Set(Object.values(cartEntries).map(e => e.id));
    const suggestions = upsellCandidates
      .filter(id => !inCartIds.has(id))
      .slice(0, 4)
      .map(id => menuData.find(m => m.id === id))
      .filter(Boolean);

    const upsellWrap = document.getElementById('cartUpsellSection');
    if (upsellWrap) upsellWrap.style.display = suggestions.length ? 'block' : 'none';

    cartUpsellList.innerHTML = '';
    suggestions.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cart-upsell-chip';
      btn.innerHTML = `+ ${escapeHtml(item.name)} <strong>KES ${item.price}</strong>`;
      btn.addEventListener('click', () => {
        const def = getDefaultVariant(item);
        addCartItem(item.id, 1, def.label, def.unitPrice, '');
      });
      cartUpsellList.appendChild(btn);
    });
  }

  function renderCartModalItems() {
    if (!cartModalItems) return;
    cartModalItems.innerHTML = '';

    for (const entry of Object.values(cartEntries)) {
      const item = menuData.find(m => m.id === entry.id);
      if (!item) continue;

      const row = document.createElement('div');
      row.className = 'cart-modal-item-row';
      row.innerHTML = `
        <div class="cart-item-top-row">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-img">
          <div class="cart-item-title-box">
            <span class="cart-item-name">${escapeHtml(item.name)}</span>
            ${entry.variantLabel ? `<span class="cart-item-variant">${escapeHtml(entry.variantLabel)}</span>` : ''}
            ${entry.note ? `<span class="cart-item-note-pill">Note: ${escapeHtml(entry.note)}</span>` : ''}
            <span class="cart-item-unit-price">KES ${entry.unitPrice.toLocaleString()} each</span>
          </div>
          <button type="button" class="btn-remove-item" data-key="${escapeHtml(entry.key)}" aria-label="Remove ${escapeHtml(item.name)}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px;"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
        <div class="cart-item-bottom-row">
          <div class="qty-control">
            <button type="button" class="qty-btn modal-dec-btn" data-key="${escapeHtml(entry.key)}" aria-label="Decrease quantity">—</button>
            <span class="qty-val">${entry.qty}</span>
            <button type="button" class="qty-btn modal-inc-btn" data-key="${escapeHtml(entry.key)}" aria-label="Increase quantity">+</button>
          </div>
          <div class="cart-item-price-tag">
            <span class="cart-item-subtotal-label">Subtotal:</span>
            <span class="cart-item-subtotal">KES ${(entry.unitPrice * entry.qty).toLocaleString()}</span>
          </div>
        </div>
      `;
      cartModalItems.appendChild(row);
    }

    cartModalItems.querySelectorAll('.modal-inc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const entry = cartEntries[btn.dataset.key];
        if (!entry) return;
        entry.qty += 1;
        updateCart(true);
        renderCurrentMenuView();
      });
    });

    cartModalItems.querySelectorAll('.modal-dec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const entry = cartEntries[btn.dataset.key];
        if (!entry) return;
        if (entry.qty > 1) {
          entry.qty -= 1;
        } else {
          delete cartEntries[btn.dataset.key];
        }
        updateCart();
        renderCurrentMenuView();
      });
    });

    cartModalItems.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        delete cartEntries[btn.dataset.key];
        updateCart();
        renderCurrentMenuView();
      });
    });

    renderCartUpsells();
  }

  function generateWhatsAppOrderText() {
    let totalPrice = 0;
    let msg = `Hi Chef Royale, I'd like to place a *${orderMeta.mode}* order 🍲\n\n`;

    if (orderMeta.customerName.trim()) {
      msg += `*Name:* ${orderMeta.customerName.trim()}\n`;
    }
    if (orderMeta.customerLocation.trim()) {
      msg += `*Details:* ${orderMeta.customerLocation.trim()}\n`;
    }
    if (orderMeta.customerName.trim() || orderMeta.customerLocation.trim()) {
      msg += `\n`;
    }

    for (const entry of Object.values(cartEntries)) {
      const item = menuData.find(m => m.id === entry.id);
      if (!item) continue;
      const lineTotal = entry.unitPrice * entry.qty;
      totalPrice += lineTotal;
      const optStr = entry.variantLabel ? ` (${entry.variantLabel})` : '';
      const noteStr = entry.note ? ` [Note: ${entry.note}]` : '';
      msg += `• ${entry.qty}x ${item.name}${optStr}${noteStr} — KES ${lineTotal.toLocaleString()}\n`;
    }

    msg += `\n*Total Amount: KES ${totalPrice.toLocaleString()}*`;

    const notes = orderMeta.notes.trim();
    if (notes) {
      msg += `\n\n*Special Instructions:* ${notes}`;
    }

    msg += `\n\nPlease confirm prep time and ${orderMeta.mode.toLowerCase()} details. Thank you!`;

    if (cartModalSubtotal) cartModalSubtotal.textContent = `KES ${totalPrice.toLocaleString()}`;
    if (btnCartWhatsAppCheckout) {
      btnCartWhatsAppCheckout.href = `https://wa.me/254718900400?text=${encodeURIComponent(msg)}`;
    }
    return msg;
  }

  if (btnCopyCartOrder) {
    btnCopyCartOrder.addEventListener('click', () => {
      copyText(generateWhatsAppOrderText(), 'Order summary');
    });
  }

  function updateCart(bumpHeader = false) {
    let totalItems = 0;
    let totalPrice = 0;

    for (const [key, entry] of Object.entries(cartEntries)) {
      const item = menuData.find(m => m.id === entry.id);
      if (!item) {
        delete cartEntries[key];
        continue;
      }
      totalItems += entry.qty;
      totalPrice += entry.unitPrice * entry.qty;
    }

    savePersistedOrder();

    if (headerCartCount) headerCartCount.textContent = String(totalItems);
    if (headerCartBtn) {
      headerCartBtn.classList.toggle('has-items', totalItems > 0);
      if (bumpHeader) {
        headerCartBtn.classList.remove('bump');
        void headerCartBtn.offsetWidth;
        headerCartBtn.classList.add('bump');
      }
    }

    if (totalItems > 0) {
      if (cartBadge) cartBadge.textContent = String(totalItems);
      if (cartTotalPrice) cartTotalPrice.textContent = `KES ${totalPrice.toLocaleString()}`;
      if (cartTotalCount) cartTotalCount.textContent = `${totalItems} item${totalItems > 1 ? 's' : ''} in order`;
      if (floatingBar) floatingBar.classList.add('active');
      if (backToTopBtn) backToTopBtn.classList.add('above-cart');
      renderCartModalItems();
      generateWhatsAppOrderText();
    } else {
      if (floatingBar) floatingBar.classList.remove('active');
      if (backToTopBtn) backToTopBtn.classList.remove('above-cart');
      closeCartModal();
    }
  }

  // --- 13. GALLERY FILTER & ENHANCED LIGHTBOX ---
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox?.querySelector('.lightbox-img');
  const lightboxTitle = lightbox?.querySelector('.lightbox-caption h4');
  const lightboxDesc = lightbox?.querySelector('.lightbox-caption p');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxThumbs = document.getElementById('lightboxThumbs');
  const lightboxActionBtn = document.getElementById('lightboxActionBtn');
  const prevBtn = lightbox?.querySelector('.lightbox-btn-prev');
  const nextBtn = lightbox?.querySelector('.lightbox-btn-next');

  let visibleGalleryItems = [...galleryItems];
  let currentLightboxIdx = 0;

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.galleryFilter;
      galleryFilterBtns.forEach(b => b.classList.toggle('active', b === btn));
      galleryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden-gallery', !match);
      });
      visibleGalleryItems = galleryItems.filter(i => !i.classList.contains('hidden-gallery'));
    });
  });

  function renderLightboxThumbs() {
    if (!lightboxThumbs) return;
    lightboxThumbs.innerHTML = '';
    visibleGalleryItems.forEach((item, idx) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'lightbox-thumb-btn' + (idx === currentLightboxIdx ? ' active' : '');
      thumbBtn.setAttribute('aria-label', `View ${item.dataset.title || 'image'}`);
      thumbBtn.innerHTML = `<img src="${item.dataset.src}" alt="">`;
      thumbBtn.addEventListener('click', () => showLightbox(idx));
      lightboxThumbs.appendChild(thumbBtn);
    });
  }

  function showLightbox(idx) {
    if (!lightbox || visibleGalleryItems.length === 0) return;
    currentLightboxIdx = (idx + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIdx];

    if (lightboxImg) {
      lightboxImg.src = item.dataset.src;
      lightboxImg.alt = item.dataset.title || '';
    }
    if (lightboxTitle) lightboxTitle.textContent = item.dataset.title || '';
    if (lightboxDesc) lightboxDesc.textContent = item.dataset.desc || '';
    if (lightboxCounter) lightboxCounter.textContent = `${currentLightboxIdx + 1} / ${visibleGalleryItems.length}`;

    if (lightboxActionBtn) {
      const action = item.dataset.action;
      if (action === 'menu' && item.dataset.menuId) {
        lightboxActionBtn.textContent = 'View & Order This Dish';
      } else if (action === 'vip') {
        lightboxActionBtn.textContent = 'Select VIP Dining Room';
      } else {
        lightboxActionBtn.textContent = 'Plan Your Royal Event';
      }
    }

    renderLightboxThumbs();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    document.body.style.overflow = '';
  }

  if (lightboxActionBtn) {
    lightboxActionBtn.addEventListener('click', () => {
      const item = visibleGalleryItems[currentLightboxIdx];
      if (!item) return;
      const action = item.dataset.action;
      const menuId = item.dataset.menuId;
      closeLightbox();
      if (action === 'menu' && menuId) {
        document.getElementById('restaurant')?.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => openDishModal(menuId), 260);
      } else if (action === 'vip') {
        selectEventSpace('VIP Dining Room', 12, 'Private Dinner Meeting');
        document.getElementById('catering')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        document.getElementById('catering')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  galleryItems.forEach(item => {
    const openThis = () => {
      const idx = visibleGalleryItems.indexOf(item);
      showLightbox(idx >= 0 ? idx : 0);
    };
    item.addEventListener('click', openThis);
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openThis();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => showLightbox(currentLightboxIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showLightbox(currentLightboxIdx + 1));
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  let lbTouchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener('touchstart', e => { lbTouchStartX = e.changedTouches[0].screenX; }, { passive: true });
    lightbox.addEventListener('touchend', e => {
      const diff = lbTouchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) showLightbox(diff > 0 ? currentLightboxIdx + 1 : currentLightboxIdx - 1);
    }, { passive: true });
  }

  // --- 14. TESTIMONIALS CAROUSEL ---
  const testimonialCarousel = document.getElementById('testimonialCarousel');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  const testimonialPrev = document.getElementById('testimonialPrev');
  const testimonialNext = document.getElementById('testimonialNext');
  let currentSlide = 0;
  let slideInterval = null;

  function showSlide(idx) {
    if (slides.length === 0) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    const track = document.querySelector('.testimonial-track');
    if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  function startSlide() {
    clearInterval(slideInterval);
    if (slides.length > 1) {
      slideInterval = setInterval(() => showSlide(currentSlide + 1), 5500);
    }
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startSlide();
    });
  });

  if (testimonialPrev) {
    testimonialPrev.addEventListener('click', () => {
      showSlide(currentSlide - 1);
      startSlide();
    });
  }

  if (testimonialNext) {
    testimonialNext.addEventListener('click', () => {
      showSlide(currentSlide + 1);
      startSlide();
    });
  }

  if (testimonialCarousel) {
    testimonialCarousel.addEventListener('mouseenter', () => clearInterval(slideInterval));
    testimonialCarousel.addEventListener('mouseleave', startSlide);

    let testTouchX = 0;
    testimonialCarousel.addEventListener('touchstart', e => { testTouchX = e.changedTouches[0].screenX; }, { passive: true });
    testimonialCarousel.addEventListener('touchend', e => {
      const diff = testTouchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) {
        showSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
        startSlide();
      }
    }, { passive: true });
  }

  if (slides.length > 0) {
    showSlide(0);
    startSlide();
  }

  // --- 15. FIND US COPY CHIPS ---
  document.querySelectorAll('.btn-copy-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy, btn.dataset.label || 'Details');
    });
  });

  // --- 16. GLOBAL KEYBOARD SHORTCUTS ---
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (lightbox?.classList.contains('active')) closeLightbox();
      else if (dishModal?.classList.contains('active')) closeDishModal();
      else if (cartModalDrawer?.classList.contains('active')) closeCartModal();
      else if (navDrawer?.classList.contains('open')) setMobileMenu(false);
    } else if (lightbox?.classList.contains('active')) {
      if (e.key === 'ArrowLeft') showLightbox(currentLightboxIdx - 1);
      if (e.key === 'ArrowRight') showLightbox(currentLightboxIdx + 1);
    }
  });

  // --- 17. INITIALIZE APP ---
  loadPersistedOrder();
  if (cartNotesInput) cartNotesInput.value = orderMeta.notes || '';
  if (cartCustomerName) cartCustomerName.value = orderMeta.customerName || '';
  if (cartCustomerLocation) cartCustomerLocation.value = orderMeta.customerLocation || '';
  serviceModeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === orderMeta.mode));
  syncLocationPlaceholder();

  renderSignatureSpotlight();
  buildSidebar();
  buildFilterChips();
  renderCurrentMenuView();
  updateCart(false);
});
