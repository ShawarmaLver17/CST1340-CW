(() => {
    const CART_KEY = 'reading_corner_cart_v1';
    const CURR_KEY = 'reading_corner_currency';
    const MUR_RATE = 46;

    const FALLBACK_BOOKS = [
        { id: 'davinci', title: 'The Da Vinci Code', author: 'Dan Brown', genre: 'Thriller', price: 9.99, isbn: '9780552154017', image: 'images/the_da_vinci_code.jpg', description: "Symbologist Robert Langdon uncovers a trail of cryptic clues hidden in Leonardo da Vinci's works after a murder at the Louvre." },
        { id: 'dune', title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', price: 12.19, isbn: '9780441172719', image: 'images/dune.jpg', description: "Set on the desert planet Arrakis, young Paul Atreides navigates political betrayal, prophecy, and the control of the universe's most valuable resource." },
        { id: 'harrypotter', title: 'Harry Potter and the Deathly Hallows', author: 'J.K. Rowling', genre: 'Fantasy', price: 24.99, isbn: '9780747591078', image: 'images/Harry_Potter_and_the_Deathly_Hallows.jpg', description: "Harry, Ron, and Hermione leave Hogwarts behind to hunt down Voldemort's remaining Horcruxes in the final battle for the wizarding world." },
        { id: 'hobbit', title: 'The Hobbit', author: 'J.R.R. Tolkien', genre: 'Fantasy', price: 14.99, isbn: '9780547928227', image: 'images/the_hobbit.jpg', description: 'Home-loving Bilbo Baggins is swept into an unexpected quest with a company of dwarves to reclaim the Lonely Mountain from the dragon Smaug.' },
        { id: 'book1984', title: '1984', author: 'George Orwell', genre: 'Science Fiction', price: 10.99, isbn: '9780451524935', image: 'images/1984.jpg', description: 'In a totalitarian surveillance state ruled by Big Brother, Winston Smith risks everything for independent thought and truth.' },
        { id: 'pride', title: 'Pride and Prejudice', author: 'Jane Austen', genre: 'Romance', price: 8.99, isbn: '9780141439518', image: 'images/pride_and_prejudice.jpg', description: 'Elizabeth Bennet and the proud Mr. Darcy clash over class, first impressions, and family expectations in Regency-era England.' },
        { id: 'boat', title: 'Three Men in a Boat', author: 'Jerome K. Jerome', genre: 'Comedy', price: 9.49, isbn: '9780140437504', image: 'images/Three Men in a Boat.webp', description: 'Three Victorian friends and their dog Montmorency embark on a misadventure-filled boating holiday up the River Thames.' },
        { id: 'treasure', title: 'Treasure Island', author: 'Robert Louis Stevenson', genre: 'Adventure', price: 11.99, isbn: '9780141321004', image: 'images/Treasure Island.jpg', description: 'Young Jim Hawkins sets sail on the Hispaniola with a mysterious treasure map—and a crew led by the charismatic pirate Long John Silver.' },
        { id: 'gonegirl', title: 'Gone Girl', author: 'Gillian Flynn', genre: 'Thriller', price: 13.99, isbn: '9780307588371', image: 'images/Gone Girl.jpg', description: 'When Amy Dunne vanishes on her fifth wedding anniversary, media scrutiny and dark secrets turn suspicion onto her husband Nick.' },
        { id: 'sapiens', title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'World History', price: 18.99, isbn: '9780062316097', image: 'images/sapiens.jpg', description: 'A sweeping narrative tracing how Homo sapiens evolved from prehistoric foragers to builders of empires, religions, and modern science.' },
        { id: 'geography', title: 'Prisoners of Geography', author: 'Tim Marshall', genre: 'Geography', price: 16.99, isbn: '9781783962433', image: 'images/prisoners_of_geography.jpg', description: 'Ten maps reveal how mountains, rivers, seas, and climate shape world politics and the strategic choices of global powers.' },
        { id: 'dracula', title: 'Dracula', author: 'Bram Stoker', genre: 'Horror', price: 9.99, isbn: '9780141439846', image: 'images/dracula.jpg', description: "Told through letters and diary entries, Jonathan Harker and Professor Van Helsing confront Count Dracula's terror spreading from Transylvania to London." },
        { id: 'martian', title: 'The Martian', author: 'Andy Weir', genre: 'Science Fiction', price: 15.99, isbn: '9780553418026', image: 'images/the_martian.jpg', description: 'Stranded alone on Mars after a dust storm, astronaut Mark Watney uses ingenuity, botany, and dark humor to survive until rescue.' },
        { id: 'romeo', title: 'Romeo and Juliet', author: 'William Shakespeare', genre: 'Romance', price: 7.99, isbn: '9780743477116', image: 'images/romeo_and_juliet.jpg', description: "Shakespeare's timeless tragedy of two young star-crossed lovers caught between the bitter feud of the Montague and Capulet families." },
        { id: 'jurassic', title: 'Jurassic Park', author: 'Michael Crichton', genre: 'Adventure', price: 14.49, isbn: '9780345538987', image: 'images/jurassic_park.jpg', description: "A billionaire's island theme park filled with genetically cloned dinosaurs spirals into chaos when security systems fail." }
    ];
    
    let books = [...FALLBACK_BOOKS];
    let selectedGenre = 'all';
    let sortBy = 'default';
    let currency = localStorage.getItem(CURR_KEY) || 'USD';

    function formatPrice(usdAmount) {
        const val = Number(usdAmount) || 0;
        if (currency === 'MUR') {
            return `Rs ${Math.round(val * MUR_RATE)}`;
        }
        return `$${val.toFixed(2)}`;
    }

    async function loadBooksFromXML() {
        try {
            const response = await fetch('books.xml');
            if (!response.ok) return;
            const xmlText = await response.text();
            const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
            if (doc.querySelector('parsererror')) return;

            const parsed = Array.from(doc.querySelectorAll('book')).map(node => {
                const rawPrice = node.querySelector('price')?.textContent || '0';
                return {
                    id: node.getAttribute('id') || '',
                    title: node.querySelector('title')?.textContent?.trim() || '',
                    author: node.querySelector('author')?.textContent?.trim() || '',
                    genre: node.querySelector('genre')?.textContent?.trim() || '',
                    price: parseFloat(rawPrice.replace(/[^0-9.]/g, '')) || 0,
                    isbn: node.querySelector('ISBN')?.textContent?.trim() || '',
                    image: node.querySelector('image')?.textContent?.trim() || '',
                    description: node.querySelector('description')?.textContent?.trim() || ''
                };
            }).filter(b => b.id && b.title);

            if (parsed.length > 0) {
                books = parsed;
            }
        } catch (err) {
            // Keep FALLBACK_BOOKS if opened locally via file://
        }
    }

    function getCart() {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartUI();
    }

    function addToCart(bookId) {
        const book = books.find(b => b.id === bookId);
        if (!book) return;

        const cart = getCart();
        const existing = cart.find(item => item.id === bookId);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                id: book.id,
                title: book.title,
                author: book.author,
                genre: book.genre,
                price: book.price,
                image: book.image,
                qty: 1
            });
        }
        saveCart(cart);
        showToast(`Added "${book.title}" to cart`);
    }

    function changeQty(bookId, delta) {
        let cart = getCart();
        const item = cart.find(i => i.id === bookId);
        if (!item) return;

        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== bookId);
        }
        saveCart(cart);
    }

    function removeFromCart(bookId) {
        const cart = getCart().filter(i => i.id !== bookId);
        saveCart(cart);
    }

    function clearCart() {
        saveCart([]);
    }

    let toastTimer = null;
    function showToast(message) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    function esc(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function createBookCardHTML(book) {
        const coverHTML = book.image
            ? `<img src="${esc(book.image)}" alt="Cover of ${esc(book.title)}">`
            : `<div class="cover-placeholder" role="img" aria-label="Cover for ${esc(book.title)}">${esc(book.title)}<span>${esc(book.author)}</span></div>`;

        return `
            <article class="card" data-book-id="${esc(book.id)}">
                <div class="card-clickable" data-action="details" data-id="${esc(book.id)}" title="Click for book details">
                    ${coverHTML}
                    <h3>${esc(book.title)}</h3>
                    <p>Author: ${esc(book.author)}</p>
                    <span class="genre-tag">${esc(book.genre)}</span>
                    <p class="price">${formatPrice(book.price)}</p>
                </div>
                <div class="card-actions">
                    <button type="button" class="btn-add-cart" data-action="add" data-id="${esc(book.id)}">Add to Cart</button>
                    <button type="button" class="btn-details" data-action="details" data-id="${esc(book.id)}" aria-label="Details for ${esc(book.title)}">Info</button>
                </div>
            </article>
        `;
    }

    function renderTopSellers() {
        const primary = document.getElementById('carousel-group-primary');
        const clone = document.getElementById('carousel-group-clone');
        if (!primary || !clone) return;

        const topBooks = books.slice(0, 10);
        const cardsMarkup = topBooks.map(createBookCardHTML).join('');
        primary.innerHTML = cardsMarkup;
        clone.innerHTML = cardsMarkup;
    }

    function renderCollection() {
        const grid = document.getElementById('collection-grid');
        const countEl = document.getElementById('collection-count');
        const genreSelect = document.getElementById('collection-genre-select');
        if (!grid) return;

        if (genreSelect && genreSelect.value !== selectedGenre) {
            genreSelect.value = selectedGenre;
        }

        document.querySelectorAll('.genre-button').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.genre === selectedGenre);
        });

        let filtered = selectedGenre === 'all'
            ? [...books]
            : books.filter(b => b.genre.toLowerCase() === selectedGenre.toLowerCase());

        if (sortBy === 'price-asc') {
            filtered.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-desc') {
            filtered.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'title-asc') {
            filtered.sort((a, b) => a.title.localeCompare(b.title));
        }

        grid.innerHTML = filtered.map(createBookCardHTML).join('');
        if (countEl) {
            countEl.textContent = `Showing ${filtered.length} of ${books.length} books`;
        }
    }

    function runSearch(rawQuery) {
        const resultsBox = document.getElementById('search-results');
        if (!resultsBox) return;

        const q = rawQuery.trim().toLowerCase();
        if (!q) {
            resultsBox.classList.remove('show');
            resultsBox.innerHTML = '';
            return;
        }

        const matches = books.filter(b =>
            b.title.toLowerCase().includes(q) ||
            b.author.toLowerCase().includes(q) ||
            b.genre.toLowerCase().includes(q) ||
            b.isbn.includes(q)
        );

        resultsBox.classList.add('show');
        if (matches.length === 0) {
            resultsBox.innerHTML = `<p class="search-message">No books found matching "${esc(rawQuery)}".</p>`;
            return;
        }

        resultsBox.innerHTML = `
            <p class="search-message">Found ${matches.length} result${matches.length === 1 ? '' : 's'} for "${esc(rawQuery)}":</p>
            <div class="search-grid">${matches.map(createBookCardHTML).join('')}</div>
        `;
    }

    function updateCartUI() {
        const cart = getCart();
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const subtotalUSD = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

        const badge = document.getElementById('nav-cart-count');
        if (badge) badge.textContent = totalQty;

        const subtotalEl = document.getElementById('cart-subtotal');
        if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalUSD);

        const listEl = document.getElementById('cart-items-list');
        if (!listEl) return;

        if (cart.length === 0) {
            listEl.innerHTML = `<div class="cart-empty"><p>Your cart is currently empty.</p><p>Browse our Top Sellers or Collection to add books!</p></div>`;
            return;
        }

        listEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                ${item.image
                    ? `<img src="${esc(item.image)}" alt="${esc(item.title)}">`
                    : `<div class="cart-item-placeholder">${esc(item.title)}</div>`}
                <div class="cart-item-info">
                    <p class="cart-item-title">${esc(item.title)}</p>
                    <p class="cart-item-price">${formatPrice(item.price)} each</p>
                    <div class="qty-controls">
                        <button type="button" class="qty-btn" data-cart-action="dec" data-id="${esc(item.id)}" aria-label="Decrease quantity">-</button>
                        <span>${item.qty}</span>
                        <button type="button" class="qty-btn" data-cart-action="inc" data-id="${esc(item.id)}" aria-label="Increase quantity">+</button>
                        <button type="button" class="remove-item-btn" data-cart-action="remove" data-id="${esc(item.id)}">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    const backdrop = document.getElementById('overlay-backdrop');
    const cartDrawer = document.getElementById('cart-drawer');
    const bookModal = document.getElementById('book-modal');

    function openCart() {
        closeBookModal();
        if (cartDrawer) cartDrawer.classList.add('open');
        if (backdrop) backdrop.classList.add('open');
    }

    function closeCart() {
        if (cartDrawer) cartDrawer.classList.remove('open');
        if (backdrop && (!bookModal || !bookModal.classList.contains('open'))) {
            backdrop.classList.remove('open');
        }
    }

    function openBookModal(bookId) {
        const book = books.find(b => b.id === bookId);
        if (!book || !bookModal) return;

        document.getElementById('modal-book-title').textContent = book.title;
        document.getElementById('modal-book-author').textContent = book.author;
        document.getElementById('modal-book-genre').textContent = book.genre;
        document.getElementById('modal-book-isbn').textContent = book.isbn;
        document.getElementById('modal-book-desc').textContent = book.description || 'Available in paperback and hardcover at The Reading Corner.';
        document.getElementById('modal-book-price').textContent = formatPrice(book.price);

        const imgWrap = document.getElementById('modal-image-wrap');
        imgWrap.innerHTML = book.image
            ? `<img src="${esc(book.image)}" alt="Cover of ${esc(book.title)}">`
            : `<div class="cover-placeholder">${esc(book.title)}<span>${esc(book.author)}</span></div>`;

        const modalAddBtn = document.getElementById('modal-add-btn');
        modalAddBtn.dataset.id = book.id;

        closeCart();
        bookModal.classList.add('open');
        if (backdrop) backdrop.classList.add('open');
    }

    function closeBookModal() {
        if (bookModal) bookModal.classList.remove('open');
        if (backdrop && (!cartDrawer || !cartDrawer.classList.contains('open'))) {
            backdrop.classList.remove('open');
        }
    }

    function updateCurrencyButton() {
        const btn = document.getElementById('currency-toggle-btn');
        if (btn) {
            btn.textContent = currency === 'MUR' ? 'Currency: MUR (Rs)' : 'Currency: USD ($)';
        }
    }

    async function init() {
        await loadBooksFromXML();
        renderTopSellers();
        renderCollection();
        updateCartUI();
        updateCurrencyButton();

        document.addEventListener('click', (e) => {
            const actionEl = e.target.closest('[data-action]');
            if (actionEl) {
                const id = actionEl.dataset.id;
                const action = actionEl.dataset.action;
                if (action === 'add') {
                    addToCart(id);
                    actionEl.classList.add('added');
                    const prev = actionEl.textContent;
                    actionEl.textContent = 'Added!';
                    setTimeout(() => {
                        actionEl.classList.remove('added');
                        actionEl.textContent = prev;
                    }, 800);
                } else if (action === 'details') {
                    openBookModal(id);
                }
                return;
            }

            const cartActionEl = e.target.closest('[data-cart-action]');
            if (cartActionEl) {
                const id = cartActionEl.dataset.id;
                const act = cartActionEl.dataset.cartAction;
                if (act === 'inc') changeQty(id, 1);
                if (act === 'dec') changeQty(id, -1);
                if (act === 'remove') removeFromCart(id);
            }
        });

        const searchForm = document.getElementById('search-form');
        const searchInput = document.getElementById('search-input');
        const clearSearchBtn = document.getElementById('clear-search-btn');

        if (searchForm && searchInput) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                runSearch(searchInput.value);
            });
            searchInput.addEventListener('input', () => {
                runSearch(searchInput.value);
            });
        }
        if (clearSearchBtn && searchInput) {
            clearSearchBtn.addEventListener('click', () => {
                searchInput.value = '';
                runSearch('');
                searchInput.focus();
            });
        }

        document.querySelectorAll('.genre-button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const g = btn.dataset.genre || 'all';
                selectedGenre = (selectedGenre === g) ? 'all' : g;
                renderCollection();
                const collectionSection = document.getElementById('collection');
                if (collectionSection) {
                    collectionSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        const genreSelect = document.getElementById('collection-genre-select');
        const sortSelect = document.getElementById('collection-sort-select');
        if (genreSelect) {
            genreSelect.addEventListener('change', () => {
                selectedGenre = genreSelect.value;
                renderCollection();
            });
        }
        if (sortSelect) {
            sortSelect.addEventListener('change', () => {
                sortBy = sortSelect.value;
                renderCollection();
            });
        }

        const currBtn = document.getElementById('currency-toggle-btn');
        if (currBtn) {
            currBtn.addEventListener('click', () => {
                currency = currency === 'USD' ? 'MUR' : 'USD';
                localStorage.setItem(CURR_KEY, currency);
                updateCurrencyButton();
                renderTopSellers();
                renderCollection();
                updateCartUI();
                const searchVal = document.getElementById('search-input')?.value || '';
                if (searchVal.trim()) runSearch(searchVal);
            });
        }

        document.getElementById('open-cart-btn')?.addEventListener('click', openCart);
        document.getElementById('close-cart-btn')?.addEventListener('click', closeCart);
        document.getElementById('close-modal-btn')?.addEventListener('click', closeBookModal);
        backdrop?.addEventListener('click', () => {
            closeCart();
            closeBookModal();
        });

        document.getElementById('modal-add-btn')?.addEventListener('click', (e) => {
            addToCart(e.currentTarget.dataset.id);
            closeBookModal();
        });

        document.getElementById('clear-cart-btn')?.addEventListener('click', () => {
            clearCart();
            const banner = document.getElementById('checkout-banner');
            if (banner) banner.classList.remove('show');
        });

        document.getElementById('checkout-btn')?.addEventListener('click', () => {
            const cart = getCart();
            const banner = document.getElementById('checkout-banner');
            if (!banner) return;
            if (cart.length === 0) {
                showToast('Add at least one book before checking out.');
                return;
            }
            const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
            banner.textContent = `Order confirmed! Thank you for shopping at The Reading Corner (${formatPrice(total)}).`;
            banner.classList.add('show');
            clearCart();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeCart();
                closeBookModal();
            }
        });

        if (window.location.hash === '#open-cart') {
            openCart();
        }
    }

    document.addEventListener('DOMContentLoaded', init);
})();
