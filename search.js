// search.js - searches every book array from carousel.js by title or author
// (carousel.js must be loaded before this file)

const input = document.getElementById("search-input");
const results = document.getElementById("search-results");

// All the books on the page in one array
const allBooks = books.concat(
    fantasyBooks, scienceFictionBooks, romanceBooks, comedyBooks, adventureBooks,
    thrillerBooks, worldHistoryBooks, geographyBooks, horrorBooks
);

function search() {
    const query = input.value.trim().toLowerCase();

    // Make a card for every book whose title or author contains what was typed
    let cardsHTML = "";
    let shownTitles = [];   // remembers which books are already shown, so none appear twice
    allBooks.forEach(book => {
        if (shownTitles.length === 5) return;           // already 5 results: stop adding more
        if (shownTitles.includes(book.title)) return;   // already shown: skip it

        if (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)) {
            cardsHTML += createCardHTML(book);
            shownTitles.push(book.title);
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
