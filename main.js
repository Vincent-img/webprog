let felhasznalok =[
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresszam: 0
    }
    
]

    let aktualFelhasznalo = null;
    let loggedin = false;
    let userPoint = 0;
    let osszPont = 0;
    let computerPoint = 0;
    let gameOver = false;


function uzenetKiir(szoveg, hibaE = true) {
    const hibaElem = document.getElementById("hiba");
    if (hibaElem) {
        hibaElem.textContent = szoveg;
        hibaElem.style.color = hibaE ? "red" : "#12a62a";
    } else {
        alert(szoveg);
    }
}

function nevEllenorzes(nev) {
    const tisztitott = nev.trim();
    const minta = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{8,20}$/;
    return minta.test(tisztitott);
}

function emailEllenorzes(email) {
    const tisztitott = email.trim();
    const minta = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return minta.test(tisztitott);
}

function letiltKepek() {
    gameOver = true;
    document.querySelectorAll(".kepek img").forEach((kep) => {
        kep.style.pointerEvents = "none";
        kep.style.opacity = loggedin ? "1" : "0.6";
    });
}

function engedKepek() {
    userPoint = 0;
    osszPont = 0;
    computerPoint = 0;
    gameOver = false;

    const tePontElem = document.getElementById("tePontod");
    const gepPontElem = document.getElementById("gepPontja");
    const eredmenyKiirElem = document.getElementById("eredmenyKiir");
    const vegeredmenyElem = document.getElementById("vegeredmeny");
    const eredmenyKepElem = document.getElementById("eredmenykep");

    if (tePontElem){
        tePontElem.innerHTML = userPoint
    } 
    if (gepPontElem){
        gepPontElem.innerHTML = computerPoint;
    } 
    if (eredmenyKiirElem){
        eredmenyKiirElem.innerHTML = "";
    } 
    if (vegeredmenyElem){
        vegeredmenyElem.innerHTML = ""
    } 
    if (eredmenyKepElem){
        eredmenyKepElem.removeAttribute("src");

    } 

document.querySelectorAll(".kepek img").forEach((kep) => {
        kep.style.pointerEvents = loggedin ? "auto" : "none";
        kep.style.opacity = loggedin ? "1" : "0.6";
        kep.style.borderWidth = "0px";
    });
}

function ujrakezd() {
    engedKepek();
}   


const felhasznalonevMezo = document.getElementById("felhasznalonev");
let felhnev = felhasznalonevMezo ? felhasznalonevMezo.value : "";
// Játek rész 
function jatek(playerChoice) {

    if (!loggedin || !aktualFelhasznalo) {
    uzenetKiir("A játékhoz előbb lépj be vagy regisztrálj!");
    letiltKepek();
    return;
    }



    if (gameOver) return;
    const felhnev = aktualFelhasznalo.nev;

    let valasztasok = ["ko", "papir", "ollo"];
    let random = Math.floor(Math.random() * 3);
    document.getElementById("koImg").style.borderWidth = "0px";
    document.getElementById("papirImg").style.borderWidth = "0px";
    document.getElementById("olloImg").style.borderWidth = "0px";

    if (playerChoice == "ko") {
        document.getElementById("koImg").style.borderWidth = "2px";
    }
    else if (playerChoice == "papir") {
        document.getElementById("papirImg").style.borderWidth = "2px";
    }
    else {
        document.getElementById("olloImg").style.borderWidth = "2px";
    }
    let computerChoice = valasztasok[random];
    document.getElementById("eredmenykep").src = `img/${computerChoice}.png`
    
    if ((playerChoice == "ko" && computerChoice == "papir") || (playerChoice == "papir" && computerChoice == "ollo") || (playerChoice == "ollo" && computerChoice == "ko")) {
        computerPoint++;
        if(computerPoint >= 10){
            aktualFelhasznalo.nyeresSzam++;
            document.getElementById("vegeredmeny").innerHTML = `${felhnev} sikeresen legyőzted a gépet (Győzelmek: ${aktualFelhasznalo.nyeresSzam})`;
    letiltKepek();
        }
        document.getElementById("eredmenyKiir").innerHTML = "A gép nyert. haha";
        document.getElementById("gepPontja").innerHTML = computerPoint;
    }
    else if ((playerChoice == "ko" && computerChoice == "ollo") || (playerChoice == "papir" && computerChoice == "ko") || (playerChoice == "ollo" && computerChoice == "papir")) {
        userPoint++;
        osszPont++; 
        if(userPoint >= 10){
            document.getElementById("vegeredmeny").innerHTML = `${aktualFelhasznalo.nev} sikeresen legyőzted a gépet`
            letiltKepek();
        }
        document.getElementById("eredmenyKiir").innerHTML = `${aktualFelhasznalo.nev} nyertél`
        document.getElementById("tePontod").innerHTML = userPoint;
    }
    else {
        document.getElementById("eredmenyKiir").innerHTML = "Döntetlen...."
    }
}



function regisztracio() {
    const emailInput = document.getElementById("email");
    const nevInput = document.getElementById("felhasznalonev");

    const email = emailInput ? emailInput.value.trim() : "";
    const nev = nevInput ? nevInput.value.trim() : "";

    if (!nevEllenorzes(nev)) {
        uzenetKiir("A név csak betűkből állhat, 8-20 karakter hosszú leeht!");
        return;
    }

    if (!emailEllenorzes(email)) {
        uzenetKiir("Hibás e-mail cím formátum!");
        return;
    }

    const nevFoglalt = felhasznalok.some(
        (f) => f.nev.toLowerCase() === nev.toLowerCase()
    );
    if (nevFoglalt) {
        uzenetKiir("Ez a felhasználónév már foglalt!");
        return;
    }

    const emailFoglalt = felhasznalok.some(
        (f) => f.email.toLowerCase() === email.toLowerCase()
    );
    if (emailFoglalt) {
        uzenetKiir("Ez az e-mail cím már létezik");
        return;
    }

    const ujFelhasznalo = {
        nev: nev,
        email: email,
        nyeresszam: 0
    };

    felhasznalok.push(ujFelhasznalo);
    aktualFelhasznalo = ujFelhasznalo;
    loggedin = true;

    uzenetKiir(`Ügyes vagy!, ${ujFelhasznalo.nev}!`, false);
    engedKepek();
}

function bejelentkezes() {
    const emailin = document.getElementById("email");
    const nevin= document.getElementById("felhasznalonev");

    const email = emailin ? emailin.value.trim() : "";
    const nev = nevin ? nevin.value.trim() : "";

    if (!nevEllenorzes(nev) || !emailEllenorzes(email)) {
        uzenetKiir("Tölsd ki a mezőket");
        return;
    }

    const talalat = felhasznalok.find(
        (f) =>
            f.nev.toLowerCase() === nev.toLowerCase() &&
            f.email.toLowerCase() === email.toLowerCase()
    );

    if (!talalat) {
        uzenetKiir("Sikertelen belépés! jegyezd meg mert így nem leszünk jóba! :<");
        return;
    }

    aktualFelhasznalo = talalat;
    loggedin = true;
    uzenetKiir(`Sikeres belépés!, ${aktualFelhasznalo.nev}!`, false);
    engedKepek();
}

function kijelentkezes() {
    loggedin = false;
    aktualFelhasznalo = null;
    letiltKepek();
}