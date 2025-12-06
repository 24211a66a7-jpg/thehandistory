// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function () {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuButton && mobileMenu) {
    // Simple toggle without animations
    mobileMenuButton.addEventListener('click', function () {
      // Just toggle the hidden class without any animations
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Menu category dropdown functionality
  const menuCategorySelect = document.getElementById('menu-category-select');
  const menuNavContainer = document.getElementById('menu-nav-container');

  if (menuCategorySelect && menuNavContainer) {
    // Initial animation state
    menuNavContainer.style.opacity = '0';

    // Trigger smooth animation after a short delay
    setTimeout(() => {
      menuNavContainer.style.opacity = '1';
    }, 100);

    menuCategorySelect.addEventListener('change', function () {
      const selectedValue = this.value;
      if (selectedValue) {
        // Apply a subtle animation effect when changing categories
        menuNavContainer.classList.remove('animate-smooth-fade');
        void menuNavContainer.offsetWidth; // Force reflow to restart animation
        menuNavContainer.classList.add('animate-smooth-fade');

        // Smooth scroll to the selected section
        const targetElement = document.querySelector(selectedValue);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  // Dark mode toggle functionality
  const darkModeToggle = document.getElementById('dark-mode-toggle');

  if (darkModeToggle) {
    // Check for saved theme preference or prefer-color-scheme
    const isDarkMode = localStorage.theme === 'dark' ||
      (!('theme' in localStorage) &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Add animation when the page loads
    setTimeout(() => {
      darkModeToggle.classList.add('transition-transform');
    }, 100);

    // Toggle dark mode on click
    darkModeToggle.addEventListener('click', function () {
      // Check current state
      const isDark = document.documentElement.classList.contains('dark');

      // Add animation class
      this.classList.add('animate-toggle');

      if (isDark) {
        // Switch to light mode
        document.documentElement.classList.remove('dark');
        localStorage.theme = 'light';
      } else {
        // Switch to dark mode
        document.documentElement.classList.add('dark');
        localStorage.theme = 'dark';
      }

      // Remove animation class after animation completes
      setTimeout(() => {
        this.classList.remove('animate-toggle');
      }, 500);
    });
  }

  // Intersection Observer for scroll animations with enhanced effects
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');

          // Add random animation delay for staggered effect
          const delay = Math.random() * 0.5;
          entry.target.style.animationDelay = `${delay}s`;

          // Add additional animation classes based on position
          const position = entry.boundingClientRect.y;
          if (position > window.innerHeight / 2) {
            entry.target.classList.add('animate-slide-up');
          } else {
            entry.target.classList.add('animate-slide-in');
          }

          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animatedElements.forEach(element => {
      observer.observe(element);
    });
  }

  // Load special dishes from JSON
  const specialDishesContainer = document.getElementById('special-dishes');
  if (specialDishesContainer) {
    fetch('handi_menu_clean.json')
      .then(response => response.json())
      .then(data => {
        // Get the specific biryani dishes
        const jointBiryani = data.find(item => item.id === 'jointBiryani');
        const chicken65Biryani = data.find(item => item.id === 'chicken65Biryani');
        const gunturChickenBiryani = data.find(item => item.id === 'gunturChickenBiryani');

        // Create array with the three specific biryani dishes
        const specialDishes = [jointBiryani, chicken65Biryani, gunturChickenBiryani];

        specialDishes.forEach(dish => {
          const dishElement = document.createElement('div');
          dishElement.className = 'food-card animate-on-scroll';

          // Use local biryani images from the images/menu directory
          let imageUrl = 'images/menu/chicken-dum-biryani.jpg';

          // Specific images for each biryani type
          if (dish.id === 'jointBiryani') {
            imageUrl = 'images/menu/joint-biryani.jpg';
          } else if (dish.id === 'chicken65Biryani') {
            imageUrl = 'images/menu/chicken-65-biryani.jpg';
          } else if (dish.id === 'gunturChickenBiryani') {
            imageUrl = 'images/menu/guntur-chicken-biryani.jpg';
          }

          dishElement.innerHTML = `
            <div class="h-64 overflow-hidden">
              <img src="${imageUrl}" alt="${dish.name}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105">
            </div>
            <div class="p-6">
              <div class="flex justify-between items-start mb-2">
                <h3 class="text-xl font-bold">${dish.name}</h3>
                <span class="font-medium text-primary">₹${dish.price}</span>
              </div>
              <p class="text-gray-600 dark:text-gray-300 mb-3">${dish.tagline}</p>
              <div class="flex">
                <span class="allergen-tag tag-spicy">Non-Veg</span>
                <span class="allergen-tag tag-gluten-free">Biryani</span>
              </div>
            </div>
          `;

          specialDishesContainer.appendChild(dishElement);
        });
      })
      .catch(error => {
        console.error('Error loading menu data:', error);
        specialDishesContainer.innerHTML = '<p class="text-center col-span-3">Unable to load special dishes. Please check back later.</p>';
      });
  }
});

// Add animation class for CSS transitions
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 100);

  // Add enhanced hover effects
  const cards = document.querySelectorAll('.food-card, .bg-white');
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.classList.add('shadow-xl', 'scale-102');
      card.style.transform = 'translateY(-5px)';
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('shadow-xl', 'scale-102');
      card.style.transform = 'translateY(0)';
    });
  });
}); 