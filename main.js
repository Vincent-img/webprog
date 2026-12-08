let felhasznalok =[
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresszam: 0
    }
    let aktualFelhasznalo = null;
    let loggedin = false;
    let userPoint = 0;
    osszPont = 0;
    let computerPoint = 0;
    let gameOver = false;
]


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

//kepek tiltása
function letiltKepek() {
    gameOver = true;
    document.querySelectorAll(".kepek img").forEach(kep => {
        kep.style.pointerEvents = "none";
        kep.style.opacity = "1";
    });
}
//kepek engedése
function engedKepek() {
    userPoint = 0;
    osszPont = 0;
    computerPoint = 0;
    gameOver = false;
    document.getElementById("tePontod").innerHTML = userPoint;
    document.getElementById("gepPontja").innerHTML = computerPoint;
    document.getElementById("eredmenyKiir").innerHTML = "";
    document.getElementById("vegeredmeny").innerHTML = "";
    document.getElementById("eredmenykep").removeAttribute("src");
    document.querySelectorAll(".kepek img").forEach(kep => {
        kep.style.pointerEvents = "auto";
        kep.style.borderWidth = "0px";
    });
}
const felhasznalonevMezo = document.getElementById("felhasznalonev");
let felhnev = felhasznalonevMezo ? felhasznalonevMezo.value : "";
// Játek rész 
function jatek(playerChoice) {

    if (loggedin == false){
        gameOver = true;
    document.querySelectorAll(".kepek img").forEach(kep => {
        kep.style.pointerEvents = "none";
        kep.style.opacity = "1";
    }); 
    
        window.open("reg.html", "_self");
        return;
    }

    if (gameOver) return;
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
            document.getElementById("vegeredmeny").innerHTML = "Sajnos elbuktál"
            letiltKepek();
        }
        document.getElementById("eredmenyKiir").innerHTML = "A gép nyert. haha";
        document.getElementById("gepPontja").innerHTML = computerPoint;
    }
    else if ((playerChoice == "ko" && computerChoice == "ollo") || (playerChoice == "papir" && computerChoice == "ko") || (playerChoice == "ollo" && computerChoice == "papir")) {
        userPoint++;
        osszPont++; 
        if(userPoint >= 10){
            document.getElementById("vegeredmeny").innerHTML = `${felhnev} sikeresen legyőzted a gépet`
            letiltKepek();
        }
        document.getElementById("eredmenyKiir").innerHTML = `${felhnev} nyertél`
        document.getElementById("tePontod").innerHTML = userPoint;
    }
    else {
        document.getElementById("eredmenyKiir").innerHTML = "Döntetlen...."
    }
}



function bejelentkezes(){
    let email = document.getElementById("email").value;
    let felhNev = document.getElementById("felhasznalonev").value;
    let hiba = document.getElementById("hiba");
    hiba.innerHTML = "";

    if(email == "" || felhNev == ""){
        hiba.innerHTML = "Töltsd ki mindkét mezőt!";
        return;
    }
    let mentettNev = localStorage.getItem("felh_" + email);
    if(mentettNev == null){
        hiba.innerHTML = "Ezzel az e-mail címmel még nem regisztráltak.";
        return;
    }
    if(mentettNev != felhNev){
        hiba.innerHTML = "Hibás felhasználónév ehhez az e-mail címhez.";
        return;
    }
    loggedin = true;
    localStorage.setItem("loggedin", "igen");
    window.open("index.html", "_self");
}
function regisztracio(){
    let email = document.getElementById("email").value.trim();
    let felhNev = document.getElementById("felhasznalonev").value.trim();
    let hiba = document.getElementById("hiba");
    hiba.innerHTML = "";

    if(email == "" || felhNev == ""){
        hiba.innerHTML = "Töltsd ki mindkét mezőt!";
        return;
    }
    if(email.length < 7){
        hiba.innerHTML = "Az e-mail cím túl rövid (legalább 7 karakter kell).";
        return;
    }
    if(!email.includes("@")){
        hiba.innerHTML = "Az e-mail címből hiányzik a @ jel.";
        return;
    }
    if(!email.includes(".")){
        hiba.innerHTML = "Az e-mail címből hiányzik a pont.";
        return;
    }
    if(email.lastIndexOf(".") < email.indexOf("@")){
        hiba.innerHTML = "Az e-mail címben a pontnak a @ jel után kell lennie.";
        return;
    }
    if(felhNev.length < 8 || felhNev.length > 20){
        hiba.innerHTML = "A felhasználónév 8 és 20 karakter között legyen.";
        return;
    }
    if(localStorage.getItem("felh_" + email) != null){
        console.log("letezik mar az email")
        hiba.innerHTML = "Ezzel az e-mail címmel már regisztráltak.";
        return;
    }
    

    
    
    localStorage.setItem("felh_" + email, felhNev);
    loggedin = true
    console.log("sikeres regisztracio");
    localStorage.setItem("loggedin", "igen")
    window.open("index.html", "_self");
}

function kijelentkezes(){
    localStorage.removeItem("loggedin")
    loggedin = false
}