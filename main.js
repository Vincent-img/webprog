let userPoint = 0;
let osszPont = 0;
let computerPoint = 0;
let gameOver = false;
let loggedin = localStorage.getItem("loggedin") == "igen";
const pupakok = []


//kép funkciok
function letiltKepek() {
    gameOver = true;
    document.querySelectorAll(".kepek img").forEach(kep => {
        kep.style.pointerEvents = "none";
        kep.style.opacity = "1";
    });
}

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
            document.getElementById("vegeredmeny").innerHTML = "Sikeresen legyőzted a gépet"
            letiltKepek();
        }
        document.getElementById("eredmenyKiir").innerHTML = "Te nyertél!"
        document.getElementById("tePontod").innerHTML = userPoint;
    }
    else {
        document.getElementById("eredmenyKiir").innerHTML = "Döntetlen...."
    }
}



function bejelentkezes(){

}

function regisztracio(){
    let email = document.getElementById("email").value;
    let felhNev = document.getElementById("felhasznalonev").value;

    

    let elobbkukac = false
    let vankukac = false
    let vanpont = false
    let joemail = false
    let eamilhosz = false
    let joemailsorrend = false
    let felhnevhossz = false

    for(let i = 0; email.length > i; i++){
        if(email[i] == "@"){
            vankukac = true
            elobbkukac = true
        }
        if(email[i] == "."){
            vanpont= true
            if(elobbkukac){
                joemailsorrend = true
            }
        }
        if(email.length > 6){
            eamilhosz = true
        }
        
    }

    if(vankukac && elobbkukac && vanpont && joemailsorrend && eamilhosz){
            joemail = true
            console.log(`jo az email` + eamilhosz)
        }
   
   
    if(felhNev.length >= 8 && felhNev.length <= 20){
        felhnevhossz = true
        console.log(`jo a felhasznalonev` + felhnevhossz)
    }

        if(joemail && felhnevhossz){
        pupakok.push({email: email, felhasznalonev: felhNev})
        loggedin = true
        localStorage.setItem("loggedin", "igen")
        window.open("index.html", "_self");
    }
    
}

