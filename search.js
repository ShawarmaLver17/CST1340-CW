// search.js - search bar for The Reading Corner
// Searches the Top Sellers books by title or author and shows matching books
// in a results grid just under the search bar.

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("search-form");
    const input = document.getElementById("search-input");
    const results = document.getElementById("search-results");

    // Read the books from the Top Sellers carousel.
    // Only the first group is used, because the second one is a duplicate for the loop.
    const cards = document.querySelectorAll(
        "#top-sellers-carousel .group:not([aria-hidden]) .card"
    );

    const books = Array.from(cards).map(function (card) {
        return {
            title: card.querySelector("h3").textContent.trim(),
            author: card.querySelector("p").textContent.replace("Author:", "").trim(),
            price: card.querySelector(".price").textContent.trim(),
            image: card.querySelector("img").getAttribute("src")
        };
    });

    // Build one result card (uses createElement so typed text is never treated as HTML)
    function createCard(book) {
        const card = document.createElement("div");
        card.className = "card";

        const img = document.createElement("img");
        img.src = book.image;
        img.alt = book.title;

        const title = document.createElement("h3");
        title.textContent = book.title;

        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = book.price;

        card.append(img, title, author, price);
        return card;
    }

    function search() {
        const query = input.value.trim().toLowerCase();
        results.innerHTML = "";

        // Empty search box: hide the results
        if (query === "") {
            results.classList.remove("show");
            return;
        }

        const matches = books.filter(function (book) {
            return book.title.toLowerCase().includes(query) ||
                   book.author.toLowerCase().includes(query);
        });

        const message = document.createElement("p");
        message.className = "search-message";

        if (matches.length === 0) {
            message.textContent = 'No books found for "' + input.value.trim() + '".';
            results.appendChild(message);
        } else {
            message.textContent = matches.length + (matches.length === 1 ? " book" : " books") + " found:";
            const grid = document.createElement("div");
            grid.className = "search-grid";
            matches.forEach(function (book) {
                grid.appendChild(createCard(book));
            });
            results.append(message, grid);
        }

        results.classList.add("show");
    }

    // Search as the user types
    input.addEventListener("input", search);

    // Stop the form from reloading the page when Enter / Search is pressed
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        search();
    });
});
