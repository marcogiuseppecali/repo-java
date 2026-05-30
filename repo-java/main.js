console.log("js caricato");

let saldo = 1000;
let importo = 200;

if (importo <= 0) {
    console.log("Importo non valido");

} else if (importo <= saldo) {
    saldo = saldo - importo;
    console.log("Prelievo effettuato");
    console.log("Nuovo saldo: " + saldo);

} else {
    console.log("Saldo insufficiente");
}