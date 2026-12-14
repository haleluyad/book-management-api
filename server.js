import app from "./app.js";
import { loadBooks } from "./books.js";
import { port } from "./config.js";

try {
    await loadBooks();

    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
} catch (error) {
    console.error(error.message);
    process.exit(1);
}