const animals = document.querySelectorAll(".myImage");

// Create background music
const backgroundMusic = new Audio("./sounds/jungle-music.mp3");
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

// Function that starts the background music
function startBackgroundMusic() {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
    }
}

//function that play sound
function playAnimalSound(soundPath) {
    const sound = new Audio(soundPath);
    sound.play();
}

// Function that adds a short visual effect to the selected animal
function animateAnimal(animal) {
    animal.classList.add("active");

    setTimeout(function () {
        animal.classList.remove("active");
    }, 400);
}

//by click in one animal
animals.forEach(function (animal) {
     animal.addEventListener("click", function () {
         /*
        SECTION 8 - New JavaScript element:
        dataset allows JavaScript to read custom data-* attributes from HTML.
        In this project, I use data-sound to get the correct sound file for each animal.
        For example: data-sound="./sounds/lion.mp3" becomes animal.dataset.sound in JavaScript.
        */        
        const soundPath = animal.dataset.sound;

        playAnimalSound(soundPath);
        startBackgroundMusic();
        animateAnimal(animal);

    });
});

//play sound if some key pressed
document.addEventListener("keydown", function (event) {
    const pressedKey = event.key.toLowerCase();

    const selectedAnimal = document.querySelector(
        `.myImage[data-key="${pressedKey}"]`
    );

    if (selectedAnimal) {
        const soundPath = selectedAnimal.dataset.sound;
        playAnimalSound(soundPath);
        startBackgroundMusic();
        animateAnimal(selectedAnimal);

    }
});