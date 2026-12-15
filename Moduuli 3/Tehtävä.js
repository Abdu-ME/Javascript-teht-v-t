const numbers = []

for (let i = 0; i < 5; i++) {
    numbers.push(prompt("Enter a number:"));
}

for (let i = 4; i >= 0; i--) {
    console.log(numbers[i]);
}

// tehtävä 1 2 pistettä

const määrä = parseInt(prompt("Kerro kuinka paljon osallistujia on"))


const nimet = []


for(let i = 0; i < määrä; i++){
    nimet[i]= prompt("Kerro heidän nimet")
}
nimet.sort((a, b) => a.localeCompare(b, "fi")); //

const nimi = document.getElementById("osallistujat");
nimi.textContent = `Nimet: ${nimet}`;

// tehtävä 2 4 pistettä

while (true) {
    const input = parseInt(prompt("Sano joku numero:"));
    
    if (input === 0) {
        break;
    }
    
    numbers.push(input);
}

numbers.sort((a, b) => b - a);

const numero = document.getElementById("Numerot")
numero.textContent = `Numerot: ${numero}`
// tehtävä 3 6 pistettä