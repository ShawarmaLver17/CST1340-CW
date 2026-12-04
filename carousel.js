// carousel.js - builds the Top Sellers carousel and the genre rows
// Top Sellers moves on its own. Each genre is a row you scroll with arrows.

// ===== Book data: one array per section =====
// To change a genre's books, edit its array.

// Top Sellers (the search bar also searches this list)
const books = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Fantasy
const fantasyBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Science Fiction
const scienceFictionBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Romance
const romanceBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Comedy
const comedyBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Adventure
const adventureBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Thriller
const thrillerBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// World History
const worldHistoryBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Geography
const geographyBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// Horror
const horrorBooks = [
    { image: "books images/the_da_vinci_code.jpg",                    title: "The Da Vinci Code",                    author: "Dan Brown",         price: "$9.99" },
    { image: "books images/dune.jpg",                                 title: "Dune",                                 author: "Frank Herbert",     price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling",      price: "$24.99" },
    { image: "books images/the_hobbit.jpg",                           title: "The Hobbit",                           author: "J.R.R. Tolkien",    price: "$14.99" },
    { image: "books images/sapiens.jpg",                              title: "Sapiens",                              author: "Yuval Noah Harari", price: "$18.99" }
];

// ===== Makes the HTML for one book card =====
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

// ===== Top Sellers: a carousel that moves on its own =====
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

// ===== Genres: a row you scroll with arrow buttons =====
function buildScrollRow(containerId, bookList) {
    let cardsHTML = "";
    bookList.forEach(book => {
        cardsHTML += createCardHTML(book);
    });

    document.getElementById(containerId).innerHTML = `
        <div class="scroll-row">
            <button class="arrow" onclick="scrollRow(this, -1)">&#10094;</button>
            <div class="scroll-track">${cardsHTML}</div>
            <button class="arrow" onclick="scrollRow(this, 1)">&#10095;</button>
        </div>
    `;
}

// Runs when an arrow is clicked: -1 = left, 1 = right
function scrollRow(button, direction) {
    const track = button.parentElement.querySelector(".scroll-track");
    track.scrollBy({ left: direction * 400, behavior: "smooth" });
}

// ===== One function per section =====
function displayTopSellersCarousel() {
    buildCarousel("top-sellers-container", books);
}

function displayFantasyCarousel() {
    buildScrollRow("fantasy-carousel", fantasyBooks);
}

function displayScienceFictionCarousel() {
    buildScrollRow("science-fiction-carousel", scienceFictionBooks);
}

function displayRomanceCarousel() {
    buildScrollRow("romance-carousel", romanceBooks);
}

function displayComedyCarousel() {
    buildScrollRow("comedy-carousel", comedyBooks);
}

function displayAdventureCarousel() {
    buildScrollRow("adventure-carousel", adventureBooks);
}

function displayThrillerCarousel() {
    buildScrollRow("thriller-carousel", thrillerBooks);
}

function displayWorldHistoryCarousel() {
    buildScrollRow("world-history-carousel", worldHistoryBooks);
}

function displayGeographyCarousel() {
    buildScrollRow("geography-carousel", geographyBooks);
}

function displayHorrorCarousel() {
    buildScrollRow("horror-carousel", horrorBooks);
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
