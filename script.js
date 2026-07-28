// --- Search Functionality ---
const searchBar = document.getElementById('searchBar');
const bookGrid = document.getElementById('bookGrid');

searchBar.addEventListener('keyup', function (e) {
  const term = e.target.value.toLowerCase();
  const books = bookGrid.getElementsByClassName('book-card');

  Array.from(books).forEach(book => {
    const title = book.querySelector('h3').textContent.toLowerCase();
    book.style.display = title.includes(term) ? 'block' : 'none';
  });
});

// --- Category Filtering ---
const categoryButtons = document.querySelectorAll('.cat-btn');

categoryButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.textContent.toLowerCase();
    const books = bookGrid.getElementsByClassName('book-card');

    Array.from(books).forEach(book => {
      // Each book card should have a data-category attribute in HTML
      const bookCategory = book.getAttribute('data-category').toLowerCase();

      if (category === 'all' || bookCategory === category) {
        book.style.display = 'block';
      } else {
        book.style.display = 'none';
      }
    });
  });
});
