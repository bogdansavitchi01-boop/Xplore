const API_URL = "https://sheetdb.io/api/v1/76bq4cunm6h1f"; // URL-ul tău
const form = document.getElementById("calatorie-form");
if (form) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault(); // oprește reîncărcarea paginii
        const date = Object.fromEntries(new FormData(form)); // {nume, email, tara}
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ data: [date] }) // SheetDB vrea { data: [ {...} ] }
            });
            if (!res.ok) throw new Error("Eroare " + res.status);
            alert("Mesajul a fost transmis!");
            form.reset();
        } catch (err) {
            alert("Eroare la transmiterea mesajului!");
        }
    });
}