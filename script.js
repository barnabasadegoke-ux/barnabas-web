// =====================================
// 1. DARK MODE AND LIGHT MODE
// =====================================

// Find the theme button in the HTML page.
const themeButton = document.getElementById("themeToggle");

// Apply either the light theme or the dark theme.
function setTheme(theme) {
    // Add the "light" class when light mode is selected.
    document.body.classList.toggle("light", theme === "light");

    // Change the button symbol to match the selected theme.
    themeButton.textContent = theme === "light" ? "☾" : "☼";

    // Update the browser's theme color.
    document.querySelector('meta[name="theme-color"]').content =
        theme === "light" ? "#eae9e5" : "#090909";
}

// Read the saved theme. Use dark mode if no theme has been saved.
setTheme(localStorage.getItem("barnex-theme") || "dark");

// Switch themes when the theme button is clicked.
themeButton.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light")
        ? "dark"
        : "light";

    // Remember the selected theme in the browser.
    localStorage.setItem("barnex-theme", nextTheme);

    // Apply the new theme.
    setTheme(nextTheme);
});


// =====================================
// 2. MOBILE NAVIGATION MENU
// =====================================

const menuButton = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

// Open or close the mobile menu.
menuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
});

// Close the mobile menu after a visitor selects a link.
mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
    });
});


// =====================================
// 3. SCROLL REVEAL ANIMATION
// =====================================

// Watch elements and detect when they enter the screen.
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add the visible class to start the CSS animation.
            entry.target.classList.add("visible");

            // Stop watching after the element has appeared.
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

// Watch every element that has the "reveal" class.
document.querySelectorAll(".reveal").forEach(element => {
    observer.observe(element);
});


// =====================================
// 4. SCROLL PROGRESS BAR
// =====================================

const progress = document.getElementById("progress");

window.addEventListener("scroll", () => {
    // Work out how much of the page can be scrolled.
    const maximumScroll =
        document.documentElement.scrollHeight - window.innerHeight;

    // Calculate the scroll position as a percentage.
    const scrollPercentage = maximumScroll > 0
        ? (window.scrollY / maximumScroll) * 100
        : 0;

    // Set the progress bar width.
    progress.style.width = scrollPercentage + "%";
});


// =====================================
// 5. AUTOMATIC FOOTER YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// =====================================
// 6. CONTACT FORM
// =====================================

const contactForm = document.getElementById("contactForm");

// The form exists only on contact.html, so check before using it.
if (contactForm) {
    contactForm.addEventListener("submit", event => {
        // Stop the browser from refreshing the page.
        event.preventDefault();

        // Read the values entered into the form.
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Prepare the email subject and message.
        const subject = encodeURIComponent("Portfolio enquiry from " + name);
        const body = encodeURIComponent(
            "Name: " + name + "\nEmail: " + email + "\n\n" + message
        );

        // Replace this address with your own email address.
        const yourEmail = "your-email@example.com";

        // Open the visitor's default email application.
        window.location.href =
            "mailto:" + yourEmail + "?subject=" + subject + "&body=" + body;

        // Show a short message below the form.
        document.getElementById("formNote").textContent =
            "Opening your email application...";
    });
}
