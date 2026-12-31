import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080"
});

export async function generateLetter(data) {
    const response = await api.post("/api/v1/letters", data);
    return response.data;
}

export async function getLetterById(id) {
    const response = await api.get(`/api/v1/letters/${encodeURIComponent(id)}`);
    return response.data;
}

// Letters are private: this browser remembers the ids of the ones written on it.
const MY_LETTERS_KEY = "heartscript.myLetters";

function readMyLetterIds() {
    try {
        const ids = JSON.parse(localStorage.getItem(MY_LETTERS_KEY));
        return Array.isArray(ids) ? ids : [];
    } catch {
        return [];
    }
}

export function rememberLetter(id) {
    try {
        const ids = [id, ...readMyLetterIds().filter((saved) => saved !== id)];
        localStorage.setItem(MY_LETTERS_KEY, JSON.stringify(ids.slice(0, 50)));
    } catch {
        // Storage can be blocked; the letter's own link still works
    }
}

export async function getMyLetters() {
    const ids = readMyLetterIds();
    const results = await Promise.allSettled(ids.map(getLetterById));
    const letters = results
        .filter((result) => result.status === "fulfilled")
        .map((result) => result.value);

    if (ids.length > 0 && letters.length === 0) {
        throw new Error("Unable to load letters");
    }
    return letters;
}
