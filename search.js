// search.js - search bar for The Reading Corner
// Searches the "books" array (from carousel.js) by title or author.
// carousel.js must be loaded before this file in the HTML.

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("search-results");

function search() {
    const query = input.value.trim().toLowerCase();

    // Empty search box: hide the results
    if (query === "") {
        results.classList.remove("show");
        return;
    }

    // Keep only the books whose title or author contains what was typed
    const matches = books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
    );

    // Make a card for each match (createCardHTML is in carousel.js)
    let cardsHTML = "";
    matches.forEach(book => {
        cardsHTML += createCardHTML(book);
    });

    if (matches.length === 0) {
        results.innerHTML = `<p class="search-message">No books found.</p>`;
    } else {
        results.innerHTML = `
            <p class="search-message">Books found: ${matches.length}</p>
            <div class="search-grid">${cardsHTML}</div>
        `;
    }

    results.classList.add("show");
}

// Search as the user types
input.addEventListener("input", search);

// Stop the page reloading when Enter or the Search button is pressed
form.addEventListener("submit", function (event) {
    event.preventDefault();
    search();
});
