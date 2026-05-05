let bevanda = prompt ( "Scegli la tua bevanda tra acqua, birra e coca-cola" );
while (true){
    if (bevanda == "1"){
        console.log("è stata selezionata l'acqua");
        break;
    } else if (bevanda == "2"){
        console.log("è stata selezionata la birra");
        break;
    } else if (bevanda == "3"){
        console.log("è stata selezionata la coca-cola");
        break;
    } else {
        bevanda = prompt("Scelta non valida, scegli tra acqua, birra e coca-cola");
    }
}