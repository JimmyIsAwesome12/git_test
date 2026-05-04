const myLibrary = [];

function Book(title, author, numOfPages, readStatus) {
    this.title = title;
    this.author = author;
    this.numOfPages = numOfPages;
    this.readStatus = readStatus;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, numOfPages, readStatus) {
    const book = new Book(title, author, numOfPages, readStatus);
    myLibrary.push(book);
}

function displayBooks() {
    const bookList = document.getElementById("bookCards");
    for (let i = 0; i < myLibrary.length; i++) {
        const newElement = document.createElement("div");
        const book = myLibrary[i];

        newElement.innerHTML = `
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.numOfPages}</p>
        <p>Status: ${book.readStatus}</p>
        <button onclick="toggleRead('${book.id}')">Read?</button>
        <button onclick="removeBook('${book.id}')">Remove?</button>
        `;
        bookList.append(newElement);
    }
}

addBookToLibrary("The Hobbit", "Tolkien", 310, true);
displayBooks();

//Button code
const newBooksButton = document.getElementById("newBooks");
const newDialog = document.getElementById("bookDialog");
newBooksButton.addEventListener("click", function() {
    newDialog.showModal();
});
//recive user input
function displayInput() {
    const bookTitle = document.getElementById('title').value;
    const bookAuthor = document.getElementById('author').value;
    const bookPages = document.getElementById('pages').value;
    const bookStatus = document.getElementById('status').checked;
    addBookToLibrary(bookTitle, bookAuthor, bookPages, bookStatus);
    newDialog.close();  
    document.getElementById("bookCards").innerHTML = "";
    displayBooks();
}

//toggle read
Book.prototype.toggleRead = function() {
    this.readStatus = !this.readStatus;
}

function toggleRead(bookId) {
    let book = null;
    for (let i = 0; i < myLibrary.length; i++) {
        if (myLibrary[i].id == bookId) {
            book = myLibrary[i];
        }
    }
    book.toggleRead();
    document.getElementById("bookCards").innerHTML = "";
    displayBooks();
}

//remove book function
function removeBook(bookId) {
    for (let i = 0; i < myLibrary.length; i++) {
        const b = myLibrary[i];
        if (b.id == bookId) {
            myLibrary.splice(i, 1);
        }
    }
    document.getElementById("bookCards").innerHTML = "";
    displayBooks();
}