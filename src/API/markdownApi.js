export async function saveToApi(payload) {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });
    if (!res.ok)
        throw new Error("Failed to save");
    return res.json();
}
//# sourceMappingURL=markdownApi.js.map