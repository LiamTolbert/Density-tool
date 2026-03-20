let mass = document.getElementById("mass");
let volume = document.getElementById("volume");

function update() {
    let m = mass.value;
    let v = volume.value;

    let density = m / v;
    document.getElementById("density").textContent = density.toFixed(2);
}

mass.oninput = update;
volume.oninput = update;

update();