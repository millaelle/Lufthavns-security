// Klikbare elementer i SVG
const telefon = document.querySelector("#telefon");
const belt = document.querySelector("#belt");
const keys = document.querySelector("#keys");
const pas = document.querySelector("#pas");
const ur = document.querySelector("#ur");
const briller = document.querySelector("#briller");

// Info-bokse
const eff = document.querySelector("#efficiency");

function telefonKlik() {
  eff.textContent = "Telefon";
  eff.innerHTML =
    "<h2> Telefon</h2><p>Telefonen skal altid ud af lommen og enten placeres i tasken eller i en bakke.</p>";
}
function urKlik() {
  eff.textContent = "Ur";
  eff.innerHTML =
    "<h2>Ur</h2><p>Husk altid at tage uret af og lig det på båndet, enten i en bakke eller i tasken.</p>";
}
function beltKlik() {
  eff.textContent = "Bælte";
  eff.innerHTML =
    "<h2>Bælte</h2><p>Bæltet skal altid af, da maskinerne scanner metal. Tag det af og læg det i bakken.";
}
function pasKlik() {
  eff.textContent = "Pas";
  eff.innerHTML =
    "<h2>Pas</h2><p>Rejser du med passet klar i lommen skal du lige huske at tage det op og lægge det på båndet, enten i tasken eller på bakken.</p>";
}
function keysKlik() {
  eff.textContent = "Nøgler";
  eff.innerHTML =
    "<h2>Nøgler</h2><p>Metal bliver scannet af maskinerne, så husk at tage nøglerne op af lommen og læg dem på båndet.</p>";
}
function brillerKlik() {
  eff.textContent = "Briller";
  eff.innerHTML =
    "<h2>Briller</h2><p>Briller kan du for det meste beholde på, dog kommer det an på hvad brillerne er lavet af og hvilke maskiner det er. Medarbejderne kan bede dig om at tage dem af.</p>";
}

telefon?.addEventListener("click", telefonKlik);
belt?.addEventListener("click", beltKlik);
pas?.addEventListener("click", pasKlik);
keys?.addEventListener("click", keysKlik);
ur?.addEventListener("click", urKlik);
briller?.addEventListener("click", brillerKlik);

// HOVER EFFEKT
belt?.addEventListener("mouseover", highlightBelt);
telefon?.addEventListener("mouseover", highlightTelefon);
keys?.addEventListener("mouseover", highlightKeys);
pas?.addEventListener("mouseover", highlightPas);
ur?.addEventListener("mouseover", highlightUr);
briller?.addEventListener("mouseover", highlightBriller);

function highlightBelt() {
  belt.style.filter = "brightness(1.3)";
}
function highlightTelefon() {
  telefon.style.filter = "brightness(1.3)";
}
function highlightKeys() {
  keys.style.filter = "brightness(1.4)";
}
function highlightPas() {
  pas.style.filter = "brightness(1.4)";
}
function highlightUr() {
  ur.style.filter = "brightness(1.3)";
}
function highlightBriller() {
  briller.style.filter = "brightness(1.5)";
}

belt?.addEventListener("mouseout", de_light);
telefon?.addEventListener("mouseout", de_light);
keys?.addEventListener("mouseout", de_light);
pas?.addEventListener("mouseout", de_light);
ur?.addEventListener("mouseout", de_light);
briller?.addEventListener("mouseout", de_light);

function de_light() {
  this.style.filter = "";
}
function de_light() {
  this.style.filter = "";
}
function de_light() {
  this.style.filter = "";
}
function de_light() {
  this.style.filter = "";
}
function de_light() {
  this.style.filter = "";
}
function de_light() {
  this.style.filter = "";
}
