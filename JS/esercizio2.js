// Esercizio 2

const primaVisita = localStorage.getItem("primaVisita");

if (primaVisita === null) {
    console.log("Benvenuto, questa e la tua prima visita!!");
    localStorage.setItem("primaVisita", "no");
} else {
    console.log("Bentornato! Siamo felici di rivederti!");

}