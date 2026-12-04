// search.js - searches the "books" array from carousel.js by title or author
// (carousel.js must be loaded before this file)

const input = document.getElementById("search-input");
const results = document.getElementById("search-results");

function search() {
    const query = input.value.trim().toLowerCase();

    // Make a card for every book whose title or author contains what was typed
    let cardsHTML = "";
    books.forEach(book => {
        if (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)) {
            cardsHTML += createCardHTML(book);
        }
    });

    // Show the cards, or a message if there are none
    results.innerHTML = `<div class="search-grid">${cardsHTML || "No books found."}</div>`;

    // Show the results box only when something is typed
    results.classList.toggle("show", query !== "");
}

// Search as the user types
input.addEventListener("input", search);

// Stop the page reloading when Enter or the Search button is pressed
document.getElementById("search-form").addEventListener("submit", event => {
    event.preventDefault();
    search();
});
