// carousel.js - builds every book carousel on the page
// Each carousel has its own function. They all use buildCarousel() to make the HTML.

// ===== Book data =====
const books = [
    { id: "davinci",     image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",              price: "$9.99" },
    { id: "dune",        image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",          price: "$12.19" },
    { id: "harrypotter", image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",           price: "$24.99" },
    { id: "hobbit",      image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",         price: "$14.99" },
    { id: "1984",        image: "books images/1984.jpg",                                 title: "1984",                                 author: "George Orwell",          price: "$10.99" },
    { id: "pride",       image: "books images/pride_and_prejudice.jpg",                  title: "Pride and Prejudice",                  author: "Jane Austen",            price: "$8.99" },
    { id: "boat",        image: "books images/Three Men in a Boat.webp",                 title: "Three Men in a Boat",                  author: "Jerome K. Jerome",       price: "$9.49" },
    { id: "treasure",    image: "books images/Treasure Island.jpg",                      title: "Treasure Island",                      author: "Robert Louis Stevenson", price: "$11.99" },
    { id: "gonegirl",    image: "books images/Gone Girl.jpg",                            title: "Gone Girl",                            author: "Gillian Flynn",          price: "$13.99" },
    { id: "sapiens",     image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari",      price: "$18.99" }
];

// ===== Shared helpers =====

// Makes the HTML for one book card.

function createCardHTML(book) {
    return `
        <div class="card">
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p class="price">${book.price}</p>
        </div>
    `;
}

// Builds a full carousel (main group + duplicate group for the loop)
// and puts it inside the element with the given id.
function buildCarousel(containerId, bookList) {
    let cardsHTML = "";
    bookList.forEach(book => {
        cardsHTML += createCardHTML(book);
    });

    document.getElementById(containerId).innerHTML = `
        <div class="carousel">
            <div class="group">${cardsHTML}</div>
            <div class="group" aria-hidden="true">${cardsHTML}</div>
        </div>
    `;
}

// ===== One function per carousel =====
// To give a genre its own books, change the list passed in, e.g.
// buildCarousel("fantasy-carousel", [books[2], books[3]]);

function displayTopSellersCarousel() {
    buildCarousel("top-sellers-container", books, { carouselId: "top-sellers-carousel", withIds: true });
}

function displayFantasyCarousel() {
    buildCarousel("fantasy-carousel", books);
}

function displayScienceFictionCarousel() {
    buildCarousel("science-fiction-carousel", books);
}

function displayRomanceCarousel() {
    buildCarousel("romance-carousel", books);
}

function displayComedyCarousel() {
    buildCarousel("comedy-carousel", books);
}

function displayAdventureCarousel() {
    buildCarousel("adventure-carousel", books);
}

function displayThrillerCarousel() {
    buildCarousel("thriller-carousel", books);
}

function displayWorldHistoryCarousel() {
    buildCarousel("world-history-carousel", books);
}

function displayGeographyCarousel() {
    buildCarousel("geography-carousel", books);
}

function displayHorrorCarousel() {
    buildCarousel("horror-carousel", books);
}

// ===== Run them all once the page has loaded =====
document.addEventListener("DOMContentLoaded", function () {
    displayTopSellersCarousel();
    displayFantasyCarousel();
    displayScienceFictionCarousel();
    displayRomanceCarousel();
    displayComedyCarousel();
    displayAdventureCarousel();
    displayThrillerCarousel();
    displayWorldHistoryCarousel();
    displayGeographyCarousel();
    displayHorrorCarousel();
});
