const coffeeSuggestions = {
  tired: {
    name: "Espresso Shot",
    image: "espresso.jpg",
    recipe: `☕ Ingredients:
- 18g finely ground coffee
- 60ml hot water

🛠️ Instructions:
1. Use an espresso machine.
2. Tamp the coffee firmly.
3. Brew for 25–30 seconds.
4. Enjoy the energy boost!`,
    time: 30
  },

  happy: {
    name: "Vanilla Latte",
    image: "vanilla_latte.jpg",
    recipe: `☕ Ingredients:
- 1 shot espresso
- 3/4 cup steamed milk
- 1 tbsp vanilla syrup

🛠️ Instructions:
1. Brew espresso into your favorite mug.
2. Add vanilla syrup.
3. Pour in steamed milk.
4. Stir and smile!`,
    time: 45
  },

  chill: {
    name: "Iced Mocha",
    image: "iced_mocha.jpg",
    recipe: `☕ Ingredients:
- 1 shot espresso
- 1/2 cup cold milk
- 1 tbsp chocolate syrup
- Ice cubes

🛠️ Instructions:
1. Brew and cool the espresso.
2. Mix with milk and chocolate syrup.
3. Pour over ice.
4. Stir well and chill out!`,
    time: 40
  },

  stressed: {
    name: "Cappuccino",
    image: "cappuccino.jpg",
    recipe: `☕ Ingredients:
- 1 shot espresso
- 1/3 cup steamed milk
- 1/3 cup milk foam

🛠️ Instructions:
1. Brew your espresso.
2. Pour steamed milk over it.
3. Top with thick milk foam.
4. Sip slowly and relax.`,
    time: 60
  }
};

let timerInterval;

// Background music
const backgroundMusic = new Audio('music.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

// Alarm sound
const alarmSound = new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg');

function suggestCoffee(mood) {
  const coffee = coffeeSuggestions[mood];

  if (coffee) {
    // Update content
    document.getElementById("coffee-name").textContent = coffee.name;
    document.getElementById("coffee-image").src = coffee.image;
    document.getElementById("coffee-recipe").textContent = coffee.recipe;
    document.querySelector(".result").style.display = "inline-block";

    // Show steam animation
    document.querySelector(".steam").style.display = "block";

    // Play background music only once
    if (backgroundMusic.paused) {
      backgroundMusic.play().catch(error => console.log("Audio play failed:", error));
    }

    // Reset timer
    clearInterval(timerInterval);
    document.getElementById("timer-display").textContent = "";
    document.getElementById("timer-section").style.display = "block";

    const brewTime = coffee.time || 30;

    // Start timer on button click
    document.getElementById("start-timer").onclick = () => {
      startTimer(brewTime);
    };
  }
}

function startTimer(duration) {
  let time = duration;
  const timerDisplay = document.getElementById("timer-display");

  clearInterval(timerInterval);
  updateDisplay(time, timerDisplay);

  timerInterval = setInterval(() => {
    time--;
    updateDisplay(time, timerDisplay);

    if (time < 0) {
      clearInterval(timerInterval);
      timerDisplay.textContent = "✅ Time’s up! Enjoy your brew!";
      alarmSound.play();
    }
  }, 1000);
}

function updateDisplay(time, displayElement) {
  if (time < 0) return;
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  displayElement.textContent = `⏱ Time Left: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

