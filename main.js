// // ESERCIZIO 1  Scrivi un programma che converta un voto numerico (voto) 
// in un giudizio seguendo questi parametri:

// se voto è minore di 18,  stampare in console  “insufficiente”
// se voto è maggiore uguale a 18 e minore di 21,  stampare in console “sufficiente”
// se voto è maggiore uguale a 21 e minore di 24,  stampare in console: “buono”

// se voto è maggiore uguale a 24 e minore di 27, stampare in console: “distinto”
// se voto è maggiore uguale a 27 e minore uguale 29, stampare in console: “ottimo”
// se voto è uguale a 30, stampare in console:  “eccellente”

// Esempio:
// let voto = 29;
// Output: Ottimo



let voto = 28;


if( voto < 18 ){
    console.log("insufficente");

} else if( voto >= 18 && voto < 21){ 
    console.log("sufficente");

} else if( voto >= 21 && voto < 24){ 
    console.log("buono");

} else if( voto >= 24 && voto < 27){ 
    console.log("distinto");

} else if( voto >= 27 && voto <= 29){ 
    console.log("ottimo");

} else if( voto = 30){ 
    console.log("eccellente");
} 

// ESERCIZIO 2 : Scrivi un programma che converta una temperatura inserita 
// dall’utente con una delle seguenti descrizioni, stampate in console:

// se temperatura è minore di 20, stampare “non ci sono più le mezze stagioni”
// se temperatura è maggiore uguale a 30, stampare “lu mare, lu sule e lu ientu”
// se temperatura è minore di 30, stampare “mi dia una peroni sudata”
// se temperatura è minore di 0, stampare “non è tanto il freddo quanto l’umidità”
// se temperatura è minore di -10, stampare “copriti…ancora ti raffreddi” (modificato)

let tempoeratura = prompt("inserire temperatura esterna in gradi: ")

if(  tempoeratura < -10){
    console.log("copriti…ancora ti raffreddi");

} else if(  tempoeratura < 0 ){ 
    console.log("non è tanto il freddo quanto l’umidità");

} else if( tempoeratura < 20 ){
    console.log("non ci sono più le mezze stagioni");

} else if(  tempoeratura < 30 ){ 
    console.log("mi dia una peroni sudata");

} else if(  tempoeratura >= 30 ){ 
    console.log("lu mare, lu sule e lu ientu");
}


// ESERCIZO 3 : Scrivi un programma che dato un numero, let num = 2, stampi la rispettiva tabellina corrispondente.

let num = prompt("inserisci il numero di cui vuoi conoscere la tabellina: ")

for( let i=0; i<=10; i++ ){
    let risultato = (num*i)
    console.log(`${num} x ${i} = ${risultato}`)
}

// ESERCIZIO 4 : Scrivi un programma che simuli un distributore di bevande e che rispetti i seguenti passaggi:

// l’utente deve poter inserire un numero
// in console dev’essere stampato il messaggio del distributore
// se inserisce 1, seleziona acqua e quindi stampare in console: “E’ stata selezionata l’acqua”
// se inserisce 2, seleziona coca cola e quindi stampare in console: “E’ stata selezionata coca cola”
// se inserisce 3, seleziona birra e quindi stampare in console: “E’ stata selezionata birra”
// se inserisce qualcosa di diverso, il programma dovra’ riproporre automaticamente la domanda di partenza

// METODO 1 ES.4
let scelta = prompt("inserire prodotto: 1. acqua, 2. coca cola, 3. birra");

switch( scelta ){
    case "1":
        console.log("E’ stata selezionata l’acqua");
        break;
    case "2":
        console.log("E’ stata selezionata coca cola");
        break;
    case "3":
        console.log("E’ stata selezionata birra");
        break;
    default:
        scelta = prompt("Scelta non valida. Reinserire prodotto: 1. acqua, 2. coca cola, 3. birra");
            switch( scelta ){
                case "1":
                    console.log("E’ stata selezionata l’acqua");
                    break;
                case "2":
                    console.log("E’ stata selezionata coca cola");
                    break;
                case "3":
                    console.log("E’ stata selezionata birra");
                    break;
            }
}

// METODO 2 ES.4

do{
    scelta = Number( prompt("inserire prodotto: 1. acqua, 2. coca cola, 3. birra"));

}while(scelta != 1 && scelta != 2 && scelta != 3){
    
    if( scelta == 1){
        console.log("E’ stata selezionata l’acqua");
    }else if( scelta == 2){
        console.log("E’ stata selezionata coca cola");
    }else if( scelta == 3){
        console.log("E’ stata selezionata birra");
    }
}


