console.log("Im printing to the console");
// Tehtävä 1 1 pistettä


const nimi = prompt("Mikä on nimesi");
console.log(`Hello, ${nimi}!`);

const tervehdys1 = document.getElementById("tervehdys");

tervehdys1.textContent = `Hello, ${nimi}!`;
// tehtävä 2 3 pistettä

const eka = prompt("Anna luku");
const toka = prompt("Anna luku");
const kolmas = prompt("Anna luku");
const ekanumero = parseInt(eka);
const tokanumero = parseInt(toka);
const kolmasnumero = parseInt(kolmas);


const summa = ekanumero + tokanumero + kolmasnumero;
const summa1 = document.getElementById("summat")
summa1.textContent = `summa: ${summa}`

// tehtävä 3 6 pistettä

const draw = Math.floor(Math.random() * 4) + 1;
const name = prompt("Mikä on nimesi");
const tulos_elementti = document.getElementById("tupa");

if (draw === 1) {
    tulos_elementti.textContent = `Tupasi ${name} on Vammelsuu`;} 
else if (draw === 2) {
    tulos_elementti.textContent = `Tupasi ${name} on Luotikainen`;
} else if (draw === 3) {
    tulos_elementti.textContent = `Tupasi ${name} on Burberry`;
} else {
    tulos_elementti.textContent = `Tupasi ${name} on Helsinki`;
}
// tehtävä 4 9 pistettä

const year = Number(prompt("sano joku vuosi"))
const leap = document.getElementById("leap")

if (year % 400 === 0) {
    leap.textContent = `${year} on karkaus vuosi`
}
else if (year % 4 === 0) {
    leap.textContent = `${year} on karkaus vuosi`
}
else {
    leap.textContent = `${year} ei ole karkaus vuosi`
}

// tehtävä 5 12 pistettä