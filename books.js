
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "books.json");

let books = [];
let nextId = 1;

// Load books when the server starts
export async function loadBooks() {
    try {
        const data = await readFile(filePath, "utf-8");
        books = JSON.parse(data);

        if (!Array.isArray(books)) {
            throw new Error("Books data must be an array.");
        }

        nextId = Math.max(0, ...books.map(book => book.id)) + 1;

        console.log("Books loaded successfully.");
    } catch (error) {
        throw new Error(`Could not load books.json: ${error.message}`);
    }
}

// Get all books
export function getAllBooks() {
    return books;
}

// Get one book
export function getBookById(id) {
    return books.find(book => book.id === id);
}

// Add a book
export function addBook(bookData) {
    const newBook = {
        id: nextId++,
        ...bookData
    };

    books.push(newBook);
    return newBook;
}

// Replace a book
export function replaceBook(id, bookData) {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) return null;

    books[index] = { id, ...bookData };
    return books[index];
}

// Update selected book fields
export function updateBook(id, bookData) {
    const book = getBookById(id);

    if (!book) return null;

    Object.assign(book, bookData);
    return book;
}

// Delete a book
export function deleteBook(id) {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) return false;

    books.splice(index, 1);
    return true;
}

