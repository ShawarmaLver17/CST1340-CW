// search.js - searches every book array from carousel.js by title or author


const input = document.getElementById("search-input"); //finds the search box to update it accordingly on the page
const results = document.getElementById("search-results"); //finds the results box to update it accordingly on the page

// All the books on the page in one array
//this allows the search to filter through every single book in all arrays
const allBooks = books.concat(
    fantasyBooks, scienceFictionBooks, romanceBooks, comedyBooks, adventureBooks,
    thrillerBooks, worldHistoryBooks, geographyBooks, horrorBooks
);

//converting data input in the search bar to lowercase and removing any empty space before search
//this removes any case sensitive issues
function search() {
    const query = input.value.trim().toLowerCase();

    // Make a card for every book whose title or author contains what was typed
    let cardsHTML = "";
    let shownTitles = [];   // remembers which books are already shown, so none appear twice
    allBooks.forEach(book => {
        if (shownTitles.length === 5) return;           // already 5 results so stop adding more
        if (shownTitles.includes(book.title)) return;   // already shown so skip it, this avoids duplicated recommendations

        if (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)) { //checking whether the input text matches any book title OR author
            cardsHTML += createCardHTML(book); // creating the card(s) shown in the result box
            shownTitles.push(book.title);// adding this title to the list, so it counts towards the 5 and isn't shown twice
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
