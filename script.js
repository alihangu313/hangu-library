fetch('books.json')
  .then(response => response.json())
  .then(data => {
    const bookList = document.getElementById('bookList');
    const searchInput = document.getElementById('searchInput');

    function displayBooks(books) {
      bookList.innerHTML = '';
      books.forEach(book => {
        const li = document.createElement('li');
        li.innerHTML = `<strong>${book.title}</strong> by ${book.author}<br>
          <a href="${book.link}" target="_blank">Read / Download</a>`;
        bookList.appendChild(li);
      });
    }

    displayBooks(data);

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      const filtered = data.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)
      );
      displayBooks(filtered);
    });
  });
