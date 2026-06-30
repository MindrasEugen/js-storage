// Esercizio 3

let visite = localStorage.getItem("visite");

if (visite === null) {
    visite = 1;
    console.log("Benvenuto, questa e la tua prima visita!!");
} else {
    visite = Number(visite) + 1;
    console.log("Bentornato! Siamo felici di rivederti! Questa e la visita numero:", visite);
}

localStorage.setItem("visite", visite);

console.log(visite);
