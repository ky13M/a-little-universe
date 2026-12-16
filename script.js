
/* =================================
   A LITTLE UNIVERSE FOR NIKWA
================================= */

// CREATE THE BACKGROUND STARS

const starBackground = document.getElementById("starBackground");

for (let i = 0; i < 85; i++) {
    const star = document.createElement("div");

    star.classList.add("background-star");
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";
    star.style.animationDuration = (2 + Math.random() * 4) + "s";

    starBackground.appendChild(star);
}


// MAIN SCREEN

const app = document.getElementById("app");


// SCREEN TRANSITION

function changeScreen(content) {

    app.style.opacity = "0";

    setTimeout(function () {
        app.innerHTML = content;
        app.style.opacity = "1";
        window.scrollTo(0, 0);
    }, 450);
}


// WELCOME SCREEN

function showWelcome() {

    changeScreen(`
        <section class="screen">

            <p class="eyebrow">A LITTLE SOMETHING JUST FOR YOU</p>

            <div class="moon">🌙</div>

            <h1>
                A Little <span class="gold">Universe</span><br>
                for Nikwa.
            </h1>

            <p class="description">
                Somewhere between the stars and the quiet of the night,
                there is a little reminder waiting just for you.
            </p>

            <p class="description">
                A reminder of how wonderful it is to have you in this world.
            </p>

            <button class="main-button" data-action="begin">
                Enter Your Little Universe ✨
            </button>

            <p class="footer">
                MADE WITH CARE, JUST FOR YOU
            </p>

        </section>
    `);
}


// LETTER SCREEN

function showLetter() {

    changeScreen(`
        <section class="screen">

            <p class="eyebrow">A MESSAGE FROM THE HEART</p>

            <h1>
                A letter for <span class="gold">you.</span>
            </h1>

            <p class="description">
                Before you explore the stars, there is something
                I would like you to read.
            </p>

            <button class="envelope" data-action="open-letter">
                💌
            </button>

            <p class="description">
                Tap the envelope to open your letter.
            </p>

            <div class="letter-panel" id="letterPanel" hidden>

                <h2 class="gold">Dear Nikwa,</h2>

                <p>
                    I wanted to create something special for you.
                    Not because there is a special occasion, but simply
                    because I think you deserve to be reminded of how
                    amazing you are.
                </p>

                <p>
                    Sometimes we get so caught up in everyday life
                    that we forget to appreciate the wonderful people
                    around us. So this is a little reminder to pause,
                    appreciate yourself and recognise the good that
                    you bring into the world.
                </p>

                <p>
                    I hope this little experience brings a smile to
                    your face, reminds you of your worth and gives
                    you a reason to celebrate the person you are.
                </p>

                <p>
                    You don't need to achieve something extraordinary
                    to deserve encouragement. You are worth celebrating
                    simply because you are you.
                </p>

                <p class="letter-signature">
                    With appreciation ♡
                </p>

                <button class="main-button" data-action="garden">
                    Explore Your Constellations ✨
                </button>

            </div>

        </section>
    `);
}


// CONSTELLATION MESSAGES

const starMessages = {

    joy: {
        title: "The Star of Joy ☀️",
        message: "Never forget to make room for happiness. Celebrate the little victories, enjoy the beautiful moments and allow yourself to experience the goodness life has to offer. Your joy matters too.",
        verse: "Nehemiah 8:10"
    },

    courage: {
        title: "The Star of Courage 🦋",
        message: "There is something beautiful about continuing to move forward, even when things are uncertain. You have more courage than you sometimes realise. Keep going, one step at a time.",
        verse: "Joshua 1:9"
    },

    kindness: {
        title: "The Star of Kindness 💜",
        message: "The kindness you show is meaningful. Never underestimate the difference a thoughtful word, a caring heart or a small act of kindness can make in someone's life.",
        verse: "Ephesians 4:32"
    },

    purpose: {
        title: "The Star of Purpose ✨",
        message: "Your life is not an accident. You have gifts, abilities and opportunities that can make a difference. Keep growing, keep discovering and never feel that you have to rush your journey.",
        verse: "Ephesians 2:10"
    },

    light: {
        title: "The Star of Light 🌟",
        message: "You carry something valuable into every space you enter. Keep being a source of encouragement, warmth and goodness. Never underestimate the beauty of the person God is shaping you to become.",
        verse: "Matthew 5:16"
    }

};


// CONSTELLATION GARDEN

function showGarden() {

    changeScreen(`
        <section class="screen">

            <p class="eyebrow">FIVE LITTLE REMINDERS</p>

            <h1>
                Find Your <span class="gold">Light.</span>
            </h1>

            <p class="description">
                Every star holds a reminder.
                Choose one and see what it has waiting for you.
            </p>

            <div class="star-garden">

                <button class="star-card" data-star="joy">
                    <span class="star-icon">✦</span>
                    <span class="star-label">JOY</span>
                </button>

                <button class="star-card" data-star="courage">
                    <span class="star-icon">✧</span>
                    <span class="star-label">COURAGE</span>
                </button>

                <button class="star-card" data-star="kindness">
                    <span class="star-icon">✦</span>
                    <span class="star-label">KINDNESS</span>
                </button>

                <button class="star-card" data-star="purpose">
                    <span class="star-icon">✧</span>
                    <span class="star-label">PURPOSE</span>
                </button>

                <button class="star-card" data-star="light">
                    <span class="star-icon">✦</span>
                    <span class="star-label">LIGHT</span>
                </button>

            </div>

            <div class="message-panel" id="starMessage" aria-live="polite">
                <h2 id="starTitle" class="gold"></h2>
                <p id="starText"></p>
                <p class="verse-reference" id="starVerse"></p>
            </div>

            <p class="description">
                Take your time. Every reminder is yours to keep. ♡
            </p>

            <button class="main-button" data-action="checkin">
                A Little Moment for Your Heart 💜
            </button>

        </section>
    `);
}


// HEART CHECK-IN

const moodMessages = {

    happy: {
        title: "Keep that joy shining! ☀️",
        text: "Celebrate the good moments. You deserve to enjoy the beautiful things happening in your life. May your happiness overflow into the lives of those around you.",
        verse: "Philippians 4:4"
    },

    tired: {
        title: "Rest is part of the journey 🌙",
        text: "You don't have to be productive every moment. Give yourself permission to slow down, breathe and take things one step at a time. You are valuable beyond what you accomplish.",
        verse: "Matthew 11:28"
    },

    overwhelmed: {
        title: "One step at a time 💜",
        text: "You don't have to figure everything out today. Take things as they come, remember what truly matters and allow God to guide you through each moment.",
        verse: "1 Peter 5:7"
    },

    uncertain: {
        title: "Your journey is still unfolding ✨",
        text: "Not knowing every answer doesn't mean you are lost. Keep learning, keep growing and trust that your next steps will become clearer as you move forward.",
        verse: "Proverbs 3:5-6"
    },

    hopeful: {
        title: "Keep looking towards the light 🌟",
        text: "Hold on to that hope. There are still beautiful experiences ahead, new things to learn and countless reasons to be grateful. Keep believing in the good that is possible.",
        verse: "Romans 15:13"
    }

};


function showCheckIn() {

    changeScreen(`
        <section class="screen">

            <p class="eyebrow">A MOMENT JUST FOR YOU</p>

            <h1>
                How is your <span class="gold">heart?</span>
            </h1>

            <p class="description">
                Whatever you're feeling today, there is room for it here.
                Choose the one that best describes your day.
            </p>

            <div class="mood-options">

                <button class="mood-button" data-mood="happy">
                    ☀️ Happy
                </button>

                <button class="mood-button" data-mood="tired">
                    🌙 A little tired
                </button>

                <button class="mood-button" data-mood="overwhelmed">
                    💜 Overwhelmed
                </button>

                <button class="mood-button" data-mood="uncertain">
                    🌧️ Uncertain
                </button>

                <button class="mood-button" data-mood="hopeful">
                    ✨ Hopeful
                </button>

            </div>

            <div class="mood-response" id="moodResponse" aria-live="polite">
                <h2 class="gold" id="moodTitle"></h2>
                <p id="moodText"></p>
                <p class="verse-reference" id="moodVerse"></p>
            </div>

            <button class="main-button" data-action="final">
                One Last Little Surprise 💌
            </button>

        </section>
    `);
}


// FINAL SURPRISE

function showFinal() {

    changeScreen(`
        <section class="screen">

            <p class="eyebrow">BEFORE YOU GO...</p>

            <div class="moon">🌟</div>

            <h1>
                Keep <span class="gold">Shining,</span><br>
                Nikwa.
            </h1>

            <div class="final-card">

                <h2 class="gold">A little reminder for you</h2>

                <p>
                    I hope this little universe reminded you of something:
                    you are an amazing person, and your presence is
                    something worth appreciating.
                </p>

                <p>
                    Keep laughing, keep discovering, keep growing and
                    keep finding reasons to enjoy this beautiful gift
                    called life.
                </p>

                <p>
                    Never let the busyness of life make you forget
                    to celebrate yourself. You deserve encouragement
                    on ordinary days too.
                </p>

                <p class="final-verse">
                    "Arise, shine; for thy light is come."
                </p>

                <p class="verse-reference">
                    Isaiah 60:1 (KJV)
                </p>

                <h2 class="gold">You are a gift, Nikwa. ♡</h2>

            </div>

            <p class="description">
                May your days be filled with joy, your heart with peace
                and your journey with God's goodness.
            </p>

            <button class="secondary-button" data-action="restart">
                ↻ Visit Your Universe Again
            </button>

            <p class="footer">
                MADE ESPECIALLY FOR NIKWA ✨
            </p>

        </section>
    `);
}


// BUTTON AND INTERACTION CONTROLS

app.addEventListener("click", function (event) {

    const actionButton = event.target.closest("[data-action]");

    if (actionButton) {

        const action = actionButton.dataset.action;

        if (action === "begin") {
            showLetter();
        }

        if (action === "open-letter") {

            const letter = document.getElementById("letterPanel");

            if (letter) {
                actionButton.classList.add("open");
                actionButton.disabled = true;
                letter.hidden = false;
            }
        }

        if (action === "garden") {
            showGarden();
        }

        if (action === "checkin") {
            showCheckIn();
        }

        if (action === "final") {
            showFinal();
        }

        if (action === "restart") {
            showWelcome();
        }
    }


    // STAR MESSAGE INTERACTIONS

    const starButton = event.target.closest("[data-star]");

    if (starButton) {

        const starType = starButton.dataset.star;
        const message = starMessages[starType];

        document.getElementById("starTitle").textContent = message.title;
        document.getElementById("starText").textContent = message.message;
        document.getElementById("starVerse").textContent =
            "A scripture to reflect on: " + message.verse;

        document.getElementById("starMessage")
            .classList.add("visible");
    }


    // MOOD INTERACTIONS

    const moodButton = event.target.closest("[data-mood]");

    if (moodButton) {

        const moodType = moodButton.dataset.mood;
        const message = moodMessages[moodType];

        document.querySelectorAll(".mood-button").forEach(function (button) {
            button.classList.remove("selected");
        });

        moodButton.classList.add("selected");

        document.getElementById("moodTitle").textContent = message.title;
        document.getElementById("moodText").textContent = message.text;
        document.getElementById("moodVerse").textContent =
            "A scripture to reflect on: " + message.verse;

        document.getElementById("moodResponse")
            .classList.add("visible");
    }

});


// START THE EXPERIENCE

showWelcome();
