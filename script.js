// Dark mode toggle logic
    const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');
    const darkModeToggleDesktop = document.getElementById('darkModeToggleDesktop');

    function toggleDarkMode() {
      document.body.classList.toggle('dark-mode');
    }

    darkModeToggleMobile.addEventListener('click', toggleDarkMode);
    darkModeToggleDesktop.addEventListener('click', toggleDarkMode);
  

    // Dark Mode Toggle Logic

const body = document.body;
const toggleDesktop = document.getElementById('darkModeToggleDesktop');
const toggleMobile = document.getElementById('darkModeToggleMobile');

// Function to toggle dark mode class
function toggleDarkMode() {
  body.classList.toggle('dark-mode');
  // Save preference
  if(body.classList.contains('dark-mode')) {
    localStorage.setItem('darkMode', 'enabled');
    updateIcons(true);
  } else {
    localStorage.setItem('darkMode', 'disabled');
    updateIcons(false);
  }
}

// Update icon (moon <-> sun)
function updateIcons(isDark) {
  const iconClass = isDark ? 'bi-sun-fill' : 'bi-moon-fill';
  const removeClass = isDark ? 'bi-moon-fill' : 'bi-sun-fill';

  [toggleDesktop, toggleMobile].forEach(btn => {
    if(btn) {
      const icon = btn.querySelector('i');
      icon.classList.remove(removeClass);
      icon.classList.add(iconClass);
    }
  });
}

// Load preference on page load
window.addEventListener('DOMContentLoaded', () => {
  if(localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    updateIcons(true);
  } else {
    updateIcons(false);
  }
});

// Attach event listeners to buttons
if(toggleDesktop) toggleDesktop.addEventListener('click', toggleDarkMode);
if(toggleMobile) toggleMobile.addEventListener('click', toggleDarkMode);


// Dark mode toggle for both desktop and mobile buttons
document.addEventListener("DOMContentLoaded", () => {
  const darkModeToggleDesktop = document.getElementById("darkModeToggleDesktop");
  const darkModeToggleMobile = document.getElementById("darkModeToggleMobile");
  const body = document.body;

  // Check localStorage for dark mode preference
  if (localStorage.getItem("darkMode") === "enabled") {
    enableDarkMode();
  }

  // Enable dark mode function
  function enableDarkMode() {
    body.classList.add("dark-mode");
    updateIcons(true);
    localStorage.setItem("darkMode", "enabled");
  }

  // Disable dark mode function
  function disableDarkMode() {
    body.classList.remove("dark-mode");
    updateIcons(false);
    localStorage.setItem("darkMode", "disabled");
  }

  // Update moon/sun icons on buttons
  function updateIcons(isDark) {
    const iconClass = isDark ? "bi-sun-fill" : "bi-moon-fill";
    [darkModeToggleDesktop, darkModeToggleMobile].forEach(button => {
      if (button) {
        const icon = button.querySelector("i");
        icon.className = `bi ${iconClass}`;
      }
    });
  }

  // Toggle dark mode on click
  [darkModeToggleDesktop, darkModeToggleMobile].forEach(button => {
    if (button) {
      button.addEventListener("click", () => {
        if (body.classList.contains("dark-mode")) {
          disableDarkMode();
        } else {
          enableDarkMode();
        }
      });
    }
  });
});
// script.js

document.addEventListener('DOMContentLoaded', () => {
  // Dark mode toggle elements
  const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');
  const darkModeToggleDesktop = document.getElementById('darkModeToggleDesktop');
  const body = document.body;

  // Cart count element
  const cartCountElem = document.getElementById('cartCount');
  let cartCount = 0; // Initial count

  // Search button
  const searchButton = document.querySelector('form button[type="button"]');
  const searchInput = document.querySelector('form input[type="search"]');

  // Load saved theme preference
  if (localStorage.getItem('darkMode') === 'enabled') {
    enableDarkMode();
  } else {
    disableDarkMode();
  }

  // Dark mode enable/disable functions
  function enableDarkMode() {
    body.classList.add('dark-mode');
    updateToggleIcons(true);
    localStorage.setItem('darkMode', 'enabled');
  }

  function disableDarkMode() {
    body.classList.remove('dark-mode');
    updateToggleIcons(false);
    localStorage.setItem('darkMode', 'disabled');
  }

  // Update icon for toggles based on mode
  function updateToggleIcons(isDark) {
    const iconClass = isDark ? 'bi-sun-fill' : 'bi-moon-fill';
    [darkModeToggleMobile, darkModeToggleDesktop].forEach(btn => {
      const icon = btn.querySelector('i');
      icon.className = `bi ${iconClass}`;
    });
  }

  // Toggle dark mode event listeners
  [darkModeToggleMobile, darkModeToggleDesktop].forEach(btn => {
    btn.addEventListener('click', () => {
      if (body.classList.contains('dark-mode')) {
        disableDarkMode();
      } else {
        enableDarkMode();
      }
    });
  });

  // Example function to update cart count (this should be called on adding/removing items)
  function updateCartCount(newCount) {
    cartCount = newCount;
    cartCountElem.textContent = cartCount;
  }

  // For demonstration: increment cart count on Cart button click
  const cartButton = document.querySelector('button[data-bs-target="#cartModal"]');
  cartButton.addEventListener('click', () => {
    updateCartCount(cartCount + 1);
  });

  // Search button handler (just alerts the search term here)
  searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
      alert(`Searching for: ${query}`);
      // Implement actual search logic or navigation here
    } else {
      alert('Please enter a search term.');
    }
  });
});

