// carousel.js - builds the carousels and scrollwheels for the different genre rows
// top sellers moves on its own, each genre is a row you scroll with arrows

//each group of books of different genres are stored in their own respective arrays
// top sellers (the search bar also searches this list)
const books = [
    { image: "books images/the_da_vinci_code.jpg", title: "The Da Vinci Code", author: "Dan Brown", price: "$9.99" },
    { image: "books images/dune.jpg", title: "Dune", author: "Frank Herbert", price: "$12.19" },
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling", price: "$24.99" },
    { image: "books images/the_hobbit.jpg", title: "The Hobbit", author: "J.R.R. Tolkien", price: "$14.99" },
    { image: "books images/sapiens.jpg", title: "Sapiens", author: "Yuval Noah Harari", price: "$18.99" }
];

// fantasy
const fantasyBooks = [
    { image: "books images/Harry_Potter_and_the_Deathly_Hallows.jpg", title: "Harry Potter and the Deathly Hallows", author: "J.K. Rowling", price: "$24.99" },
    { image: "books images/the_hobbit.jpg", title: "The Hobbit", author: "J.R.R. Tolkien", price: "$14.99" },
    { image: "books images/a_game_of_thrones.jpg", title: "A Game of Thrones", author: "George R.R. Martin", price: "$16.99" },
    { image: "books images/the_name_of_the_wind.jpg", title: "The Name of the Wind", author: "Patrick Rothfuss", price: "$15.49" },
    { image: "books images/the_lion_the_witch_and_the_wardrobe.jpg", title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis", price: "$8.99" }
];

// science fiction
const scienceFictionBooks = [
    { image: "books images/dune.jpg", title: "Dune", author: "Frank Herbert", price: "$12.19" },
    { image: "books images/1984.jpg", title: "1984", author: "George Orwell", price: "$10.99" },
    { image: "books images/brave_new_world.jpg", title: "Brave New World", author: "Aldous Huxley", price: "$10.49" },
    { image: "books images/enders_game.jpg", title: "Ender's Game", author: "Orson Scott Card", price: "$11.99" },
    { image: "books images/project_hail_mary.jpg", title: "Project Hail Mary", author: "Andy Weir", price: "$17.99" }
];

// romance
const romanceBooks = [
    { image: "books images/pride_and_prejudice.jpg", title: "Pride and Prejudice", author: "Jane Austen", price: "$8.99" },
    { image: "books images/jane_eyre.jpg", title: "Jane Eyre", author: "Charlotte Brontë", price: "$8.49" },
    { image: "books images/the_notebook.jpg", title: "The Notebook", author: "Nicholas Sparks", price: "$11.49" },
    { image: "books images/me_before_you.jpg", title: "Me Before You", author: "Jojo Moyes", price: "$12.99" },
    { image: "books images/the_fault_in_our_stars.jpg", title: "The Fault in Our Stars", author: "John Green", price: "$10.99" }
];

// comedy
const comedyBooks = [
    { image: "books images/Three Men in a Boat.webp", title: "Three Men in a Boat", author: "Jerome K. Jerome", price: "$9.49" },
    { image: "books images/the_hitchhikers_guide_to_the_galaxy.jpg", title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", price: "$9.99" },
    { image: "books images/good_omens.jpg", title: "Good Omens", author: "Terry Pratchett & Neil Gaiman", price: "$12.49" },
    { image: "books images/catch_22.jpg", title: "Catch-22", author: "Joseph Heller", price: "$11.99" },
    { image: "books images/right_ho_jeeves.jpg", title: "Right Ho, Jeeves", author: "P.G. Wodehouse", price: "$8.99" }
];

// adventure
const adventureBooks = [
    { image: "books images/Treasure Island.jpg", title: "Treasure Island", author: "Robert Louis Stevenson", price: "$11.99" },
    { image: "books images/the_hobbit.jpg", title: "The Hobbit", author: "J.R.R. Tolkien", price: "$14.99" },
    { image: "books images/life_of_pi.jpg", title: "Life of Pi", author: "Yann Martel", price: "$12.99" },
    { image: "books images/around_the_world_in_eighty_days.jpg", title: "Around the World in Eighty Days", author: "Jules Verne", price: "$7.99" },
    { image: "books images/robinson_crusoe.jpg", title: "Robinson Crusoe", author: "Daniel Defoe", price: "$7.49" }
];

// thriller
const thrillerBooks = [
    { image: "books images/the_da_vinci_code.jpg", title: "The Da Vinci Code", author: "Dan Brown", price: "$9.99" },
    { image: "books images/Gone Girl.jpg", title: "Gone Girl", author: "Gillian Flynn", price: "$13.99" },
    { image: "books images/the_girl_with_the_dragon_tattoo.jpg", title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", price: "$13.49" },
    { image: "books images/the_silent_patient.jpg", title: "The Silent Patient", author: "Alex Michaelides", price: "$14.99" },
    { image: "books images/the_girl_on_the_train.jpg", title: "The Girl on the Train", author: "Paula Hawkins", price: "$12.99" }
];

// world history
const worldHistoryBooks = [
    { image: "books images/sapiens.jpg", title: "Sapiens", author: "Yuval Noah Harari", price: "$18.99" },
    { image: "books images/guns_germs_and_steel.jpg", title: "Guns, Germs, and Steel", author: "Jared Diamond", price: "$17.49" },
    { image: "books images/the_silk_roads.jpg", title: "The Silk Roads", author: "Peter Frankopan", price: "$18.49" },
    { image: "books images/spqr.jpg", title: "SPQR", author: "Mary Beard", price: "$16.99" },
    { image: "books images/the_guns_of_august.jpg", title: "The Guns of August", author: "Barbara W. Tuchman", price: "$15.99" }
];

// geography
const geographyBooks = [
    { image: "books images/prisoners_of_geography.jpg", title: "Prisoners of Geography", author: "Tim Marshall", price: "$15.99" },
    { image: "books images/the_power_of_geography.jpg", title: "The Power of Geography", author: "Tim Marshall", price: "$16.99" },
    { image: "books images/the_revenge_of_geography.jpg", title: "The Revenge of Geography", author: "Robert D. Kaplan", price: "$17.49" },
    { image: "books images/atlas_of_remote_islands.jpg", title: "Atlas of Remote Islands", author: "Judith Schalansky", price: "$19.99" },
    { image: "books images/maphead.jpg", title: "Maphead", author: "Ken Jennings", price: "$13.99" }
];

// horror
const horrorBooks = [
    { image: "books images/dracula.jpg", title: "Dracula", author: "Bram Stoker", price: "$7.99" },
    { image: "books images/frankenstein.jpg", title: "Frankenstein", author: "Mary Shelley", price: "$7.49" },
    { image: "books images/the_shining.jpg", title: "The Shining", author: "Stephen King", price: "$14.99" },
    { image: "books images/it.jpg", title: "It", author: "Stephen King", price: "$17.99" },
    { image: "books images/the_haunting_of_hill_house.jpg", title: "The Haunting of Hill House", author: "Shirley Jackson", price: "$12.49" }
];

//makes the HTML for one book card by changing pre set parameters using arrays
// ${} is used to show that the values within the {} are placeholders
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

//top sellers are displayed as a carousel that moves on its own 
function buildCarousel(containerId, bookList) {
    //this first part stores a list of cards in the variable cardsHTML using the count until all the books are used
    //for the repective genre specifies by the containerId parameter
    let cardsHTML = "";
    bookList.forEach(book => {
        cardsHTML += createCardHTML(book);
    });
    //setting up the first 5 cards of the carousel and another 5 as duplicates to ensure smooth loop
    document.getElementById(containerId).innerHTML = `
        <div class="carousel">
            <div class="group">${cardsHTML}</div>
            <div class="group" aria-hidden="true">${cardsHTML}</div>
        </div>
    `;
}

// all other genres are displayed as a row you scroll with arrow buttons
function buildScrollRow(containerId, bookList) {
    //creating card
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
}//#10094 and #10095 are the codes to make arrow symbols in different directions

// runs when an arrow is clicked: -1 = left, 1 = right
function scrollRow(button, direction) {
    const track = button.parentElement.querySelector(".scroll-track");
    track.scrollBy({ left: direction * 400, behavior: "smooth" });
}

// one function per section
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

// run them all once the page has loaded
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
