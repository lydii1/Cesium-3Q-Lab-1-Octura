const PI = Math.PI;
const G = 6.67e-11;

function calculatePeriod(){
    let radius = parseFloat(document.getElementById("radius").value);
    let mass = parseFloat(document.getElementById("mass").value);
    let time = Math.sqrt( (4 * (PI ** 2) * (radius ** 3) ) / (G * mass))
    let result = `The time is ${time}`

    document.getElementById("result").innerText = result;
}
