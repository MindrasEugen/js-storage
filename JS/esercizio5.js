// Esercizio 5

const btn = document.querySelector("#lingua");
const testo = document.querySelector(".testo");

let lingua = localStorage.getItem("lingua") || "italiano";

if (lingua === "italiano") {
    testo.textContent = "Ciao!";
    btn.textContent = "Cambia lingua";
} else {
    testo.textContent = "Hello!";
    btn.textContent = "Change language";
}

btn.addEventListener("click", () => {
    if (lingua === "italiano") {
        lingua = "inglese";
        testo.textContent = "Hello!";
        btn.textContent = "Change language"
    } else {
        lingua = "italiano";
        testo.textContent = "Ciao!";
        btn.textContent = "Cambia lingua"
    }
    localStorage.setItem("lingua", lingua);
});

