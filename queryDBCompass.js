/////////////////////////////////////
/////GESTIONE CARICAMENTO PAGINE/////
/////////////////////////////////////
const PATH_PAGINA_HOME = "queryDBCompass.html"

function caricaHome() {
    caricaPagina(PATH_PAGINA_HOME)
}

function caricaPagina(pagina) {
    window.location.replace(pagina)
}

/////////////////////////////////////////
/////DICHIARAZIONE VARIABILI GLOBALI/////
/////////////////////////////////////////
const spinner = document.querySelector("#spinner");

////////////////////////////////////
/////GESTIONE CHIAMATA FUNZIONI/////
////////////////////////////////////
window.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.includes("queryDBCompass.html")) {
    gestisciSpinner();
  }
});

//////////////////////////
/////GESTIONE SPINNER/////
//////////////////////////
function gestisciSpinner() {
    // Verifico se il caricamento della pagina è già terminato
    if (document.readyState === "complete") {
        // Se sì, nascondo lo spinner
        spinner.classList.add("d-none");
    } else {
        // Se la pagina non è ancora completamente caricata,
        // allora aspetta l'evento "load" (il completamento del caricamento)
        window.addEventListener("load", () => {
            // Quando il caricamento è finito, si nasconde lo spinner
            spinner.classList.add("d-none");
        });
    }
}