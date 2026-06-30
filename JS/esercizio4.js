// Esercizio 4

const btn = document.querySelector("#tema");

const temaSalvato = localStorage.getItem("tema");

if (temaSalvato === "dark") {
    document.body.classList.add("dark-mode");
}

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("tema", "dark");
    } else {
        localStorage.setItem("tema", "light");
    }
});
