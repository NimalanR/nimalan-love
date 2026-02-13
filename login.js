function login() {

    // 🔐 CORRECT LOGIN DETAILS
    const correctName = "NIMALAN";
    const correctDate = "2024-08-29"; // YYYY-MM-DD

    const name = document.getElementById("name").value.trim();
    const date = document.getElementById("date").value;

    if (name === correctName && date === correctDate) {
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText =
            "❌ Wrong name or proposed date 💔";
    }
}
