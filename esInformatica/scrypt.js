function codifica(btn, mittente, destinatario) {

    const i = btn.getAttribute("for");
    const testo = document.getElementById(i).value;

    const mit = document.getElementById(mittente);
    const cod = document.getElementById("codifica");
    const dest = document.getElementById(destinatario);

    mit.innerHTML += "INVIATO: " + testo + "<br>";

    let risultato = testo;

    // CESARE
    if (document.getElementById("CheckCesare").checked) {

        let k = parseInt(document.getElementById("cesare").value);

        risultato = codificaCesare(risultato, k);
    }

    // VIGENERE
    if (document.getElementById("vigenere").checked) {

        let chiave = prompt("Inserisci chiave Vigenere");

        if (chiave != null && chiave != "") {
            risultato = codificaVigenere(risultato, chiave);
        }
    }

    // MONOALFABETICO
    if (document.getElementById("monoalfabetica").checked) {

        risultato = codificaMonoAlf(risultato);
    }

    cod.innerHTML += risultato + "<br>";
    dest.innerHTML += "RICEVUTO: " + testo + "<br>";
}



// ---------------- CESARE ----------------

function cesare(c, k) {

    let code = c.charCodeAt(0);
    k = k % 26;

    // Maiuscole
    if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + k + 26) % 26) + 65);
    }

    // Minuscole
    if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + k + 26) % 26) + 97);
    }

    return c;
}

function codificaCesare(testo, k) {

    let risultato = "";

    for (let i = 0; i < testo.length; i++) {
        risultato += cesare(testo[i], k);
    }

    return risultato;
}



// ---------------- VIGENERE ----------------

function codificaVigenere(testo, chiave) {

    let risultato = "";
    let j = 0;

    for (let i = 0; i < testo.length; i++) {

        let c = testo[i];
        let code = c.charCodeAt(0);

        // Controlla se è una lettera
        if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {

            // Prende lettera chiave
            let k = chiave[j];

            // Passa alla lettera successiva
            j++;

            // Se finisce la chiave ricomincia da capo
            if (j == chiave.length) {
                j = 0;
            }

            // Trasforma lettera chiave in numero
            let shift = k.toLowerCase().charCodeAt(0) - 97;

            // Applica Cesare
            risultato += cesare(c, shift);

        } else {

            risultato += c;
        }
    }

    return risultato;
}


// ---------------- MONOALFABETICO ----------------

function codificaMonoAlf(testo) {

    const normale = "abcdefghijklmnopqrstuvwxyz";
    const nuovo = "qwertyuiopasdfghjklzxcvbnm";

    let risultato = "";

    for (let i = 0; i < testo.length; i++) {

        let c = testo[i];
        let lower = c.toLowerCase();

        let pos = normale.indexOf(lower);

        if (pos != -1) {

            let lettera = nuovo[pos];

            if (c === c.toUpperCase()) {
                lettera = lettera.toUpperCase();
            }

            risultato += lettera;

        } else {

            risultato += c;
        }
    }

    return risultato;
}