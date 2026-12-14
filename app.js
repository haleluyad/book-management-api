import express from "express";

import {
    getAllBooks,
    getBookById,
    addBook,
    replaceBook,
    updateBook,
    deleteBook
} from "./books.js";
const app= express();
app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});

app.get("/books", (req, res) => {
    const { genre } = req.query;

    let books = getAllBooks();

    if (genre !== undefined) {
        if (typeof genre !== "string" || !genre.trim()) {
            return res.status(400).json({
                error: "Invalid genre filter"
            });
        }

        books = books.filter(
            book => book.genre.toLowerCase() === genre.trim().toLowerCase()
        );
    }

    res.status(200).json(books);
});
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid book ID"
        });
    }

    const book = getBookById(id);

    if (!book) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    res.status(200).json(book);
});

app.post("/books", (req, res) => {
    const { title, author, genre } = req.body;

    if (
        !req.body ||
        Object.keys(req.body).length !== 3 ||
        Object.keys(req.body).some(key =>
            !["title", "author", "genre"].includes(key)
        ) ||
        [title, author, genre].some(
            value => typeof value !== "string" || !value.trim()
        )
    ) {
        return res.status(400).json({
            error: "Title, author, and genre are required as non-empty strings."
        });
    }

    const newBook = addBook({
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim()
    });

    res.location(`/books/${newBook.id}`);
    res.status(201).json(newBook);
});

app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Invalid book ID" });
    }

    const { title, author, genre } = req.body;

    if (
        !req.body ||
        Object.keys(req.body).length !== 3 ||
        Object.keys(req.body).some(key =>
            !["title", "author", "genre"].includes(key)
        ) ||
        [title, author, genre].some(
            value => typeof value !== "string" || !value.trim()
        )
    ) {
        return res.status(400).json({
            error: "Title, author, and genre are required."
        });
    }

    const updatedBook = replaceBook(id, {
        title: title.trim(),
        author: author.trim(),
        genre: genre.trim()
    });

    if (!updatedBook) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(updatedBook);
});

app.patch("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Invalid book ID" });
    }

    const updates = req.body;
    const allowedFields = ["title", "author", "genre"];

    if (
        !updates ||
        typeof updates !== "object" ||
        Array.isArray(updates) ||
        Object.keys(updates).length === 0 ||
        Object.keys(updates).some(key => !allowedFields.includes(key)) ||
        Object.values(updates).some(
            value => typeof value !== "string" || !value.trim()
        )
    ) {
        return res.status(400).json({
            error: "Provide at least one valid book field."
        });
    }

    const cleanUpdates = Object.fromEntries(
        Object.entries(updates).map(([key, value]) => [key, value.trim()])
    );

    const updatedBook = updateBook(id, cleanUpdates);

    if (!updatedBook) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(updatedBook);
});

app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Invalid book ID" });
    }

    const deleted = deleteBook(id);

    if (!deleted) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.status(204).send();
});
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "Malformed JSON"
        });
    }

    console.error(err);

    res.status(500).json({
        error: "Internal server error"
    });
});

export default app;