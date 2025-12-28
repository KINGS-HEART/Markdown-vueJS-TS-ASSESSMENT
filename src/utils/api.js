export async function saveMarkdown(content) {
    try {
        const res = await fetch("https://your-api.com/api/save", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content }),
        });
        return await res.json();
    }
    catch (error) {
        console.error("Error saving markdown:", error);
    }
}
export async function loadMarkdown(id) {
    try {
        const res = await fetch(`https://your-api.com/api/load/${id}`);
        const data = await res.json();
        return data.content;
    }
    catch (error) {
        console.error("Error loading markdown:", error);
    }
}
//# sourceMappingURL=api.js.map