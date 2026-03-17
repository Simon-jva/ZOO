let animalCount = 0;

const counter = document.getElementById("counter");

function updateCounter(){
    counter.textContent = "Animals on Screen: " + animalCount;
}

function revealAnimal(btnId, animalId, hideBtnId){

    const btn = document.getElementById(btnId);
    const animal = document.getElementById(animalId);
    const hideBtn = document.getElementById(hideBtnId);

    if(animal.classList.contains("hidden")){
        animal.classList.remove("hidden");
        hideBtn.classList.remove("hidden");
        btn.classList.add("active");
        animalCount++;
        updateCounter();
    }
}

function hideAnimal(btnId, animalId, hideBtnId){

    const btn = document.getElementById(btnId);
    const animal = document.getElementById(animalId);
    const hideBtn = document.getElementById(hideBtnId);

    if(!animal.classList.contains("hidden")){
        animal.classList.add("hidden");
        hideBtn.classList.add("hidden");
        btn.classList.remove("active");

        animalCount--;
        updateCounter();
    }
}


// REVEAL BUTTONS
document.getElementById("catBtn").onclick =
    () => revealAnimal("catBtn","cat","hideCat");

document.getElementById("dogBtn").onclick =
    () => revealAnimal("dogBtn","dog","hideDog");

document.getElementById("cowBtn").onclick =
    () => revealAnimal("cowBtn","cow","hideCow");


// HIDE RESULT BUTTONS
document.getElementById("hideCat").onclick =
    () => hideAnimal("catBtn","cat","hideCat");

document.getElementById("hideDog").onclick =
    () => hideAnimal("dogBtn","dog","hideDog");

document.getElementById("hideCow").onclick =
    () => hideAnimal("cowBtn","cow","hideCow");


// ⭐ RESET ZOO BUTTON (NEW — THIS FIXES YOUR ISSUE)
document.getElementById("resetBtn").onclick = function(){

    const animals = document.querySelectorAll(".animal");
    animals.forEach(a => a.classList.add("hidden"));

    const hideButtons = document.querySelectorAll(".hide-btn");
    hideButtons.forEach(b => b.classList.add("hidden"));

    const revealButtons = document.querySelectorAll(".button-area button");
    revealButtons.forEach(btn => btn.classList.remove("active"));

    animalCount = 0;
    updateCounter();
}