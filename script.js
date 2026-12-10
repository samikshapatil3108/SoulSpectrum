
console.log("Welcome to SoulSpectrum!");
const personalityForm = document.getElementById("personalityForm");

if (personalityForm) {
    personalityForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const formData = new FormData(personalityForm);
        const answers = {};

        for (const [question, answer] of formData.entries()) {
            answers[question] = answer;
        }

        localStorage.setItem(
            "soulSpectrumAnswers",
            JSON.stringify(answers)
        );

        window.location.href = "results.html";
    });
}

// SOULSPECTRUM RESULT MATCHING

const resultContainer = document.getElementById("resultCards");

if (resultContainer) {

    const savedAnswers = JSON.parse(
        localStorage.getItem("soulSpectrumAnswers") || "{}"
    );

    const answersText = Object.values(savedAnswers)
        .join(" ")
        .toLowerCase();

    const profiles = [
        {
            name: "The Dreamer",
            keywords: ["creativity", "art", "dreams", "imagination", "inspiration"],
            description: "You have a creative soul and a beautiful imagination.",
            star: "Vega",
            weapon: "Mjolnir",
            flower: "Iris",
            chemicalElement: "Neon",
            weather: "Starlit Night",
            naturalElement: "Air",
            music: "Dream Pop",
            planet: "Neptune"
        },
        {
            name: "The Explorer",
            keywords: ["adventure", "freedom", "exploring", "energetic", "confidence"],
            description: "You love discovering new things and making your own path.",
            star: "Sirius",
            weapon: "Stormbreaker",
            flower: "Sunflower",
            chemicalElement: "Gold",
            weather: "Golden Sunrise",
            naturalElement: "Fire",
            music: "Indie Pop",
            planet: "Mars"
        },
        {
            name: "The Peacekeeper",
            keywords: ["peace", "calm", "patience", "quiet", "nature"],
            description: "You appreciate peaceful moments and find beauty in simplicity.",
            star: "Polaris",
            weapon: "Vibranium Shield",
            flower: "Lotus",
            chemicalElement: "Oxygen",
            weather: "Gentle Rain",
            naturalElement: "Water",
            music: "Soft Piano",
            planet: "Earth"
        },
        {
            name: "The Heartkeeper",
            keywords: ["kindness", "relationships", "love", "caring", "happiness"],
            description: "You value meaningful connections and bring warmth to others.",
            star: "Spica",
            weapon: "Sudarshan Chakra",
            flower: "Rose",
            chemicalElement: "Copper",
            weather: "Spring Morning",
            naturalElement: "Earth",
            music: "Acoustic Melody",
            planet: "Venus"
        },
        {
            name: "The Thinker",
            keywords: ["knowledge", "learning", "thoughtful", "curiosity", "understand"],
            description: "You are curious, observant and always interested in understanding the world.",
            star: "Arcturus",
            weapon: "Trishul",
            flower: "Orchid",
            chemicalElement: "Silicon",
            weather: "Misty Morning",
            naturalElement: "Air",
            music: "Instrumental",
            planet: "Saturn"
        }
    ];

    let bestProfile = profiles[0];
    let highestScore = -1;

    profiles.forEach(profile => {

        let score = 0;

        profile.keywords.forEach(keyword => {
            if (answersText.includes(keyword)) {
                score++;
            }
        });

        if (score > highestScore) {
            highestScore = score;
            bestProfile = profile;
        }
    });
  
const profileKey = bestProfile.name.toLowerCase().replace("the ", "");
  
    const resultItems = [
    {
        category: "You as a Star",
        name: bestProfile.star,
        description: "This star reflects your unique personality and the light you bring into the world.",
image: `images/${profileKey}-star.${profileKey === "dreamer" ? "webp" : "jpg"}`
    },
    {
        category: "You as a Weapon",
        name: bestProfile.weapon,
        description: "This iconic weapon represents your inner strengths and distinctive personality.",
image: `images/${profileKey}-weapon.jpg`
    },
    {
        category: "You as a Flower",
        name: bestProfile.flower,
        description: "This flower reflects the beauty and special qualities within you.",
image: `images/${profileKey}-flower.jpg`
    },
    {
        category: "You as a Chemical Element",
        name: bestProfile.chemicalElement,
        description: "This element represents your unique nature and the qualities that make you special.",
image: `images/${profileKey}-element.jpg`
    },
    {
        category: "You as Weather",
        name: bestProfile.weather,
        description: "This weather reflects the atmosphere and feeling your personality creates.",
image: `images/${profileKey}-weather.jpg`
    },
    {
        category: "You as a Natural Element",
        name: bestProfile.naturalElement,
        description: "This element represents the deeper nature and energy of your personality.",
image: `images/${profileKey}-nature.jpg`
    },
    {
        category: "You as Music",
        name: bestProfile.music,
        description: "This music reflects the rhythm of your thoughts and emotions.",
image: `images/${profileKey}-music.jpg`
    },
    {
        category: "You as a Planet",
        name: bestProfile.planet,
        description: "This planet represents your unique place in the vast universe.",
image: `images/${profileKey}-planet.jpg`
    }
];

    resultContainer.innerHTML = `
        <div class="result-card">
            <div class="result-card-content">
                <p class="category">YOUR PERSONALITY</p>
                <h2>${bestProfile.name}</h2>
                <p>${bestProfile.description}</p>
            </div>
        </div>
    `;

    resultItems.forEach(item => {

    resultContainer.innerHTML += `
        <div class="result-card">
            <img src="${item.image}" alt="${item.name}" class="result-image">

            <div class="result-card-content">
                <p class="category">${item.category}</p>
                <h2>${item.name}</h2>
                <p>${item.description}</p>
            </div>
            <button class="download-card-btn">
    Download Card
</button>
        </div>
    `;

});
  document.querySelectorAll(".download-card-btn").forEach((button, index) => {

    button.addEventListener("click", async () => {

        const originalCard = button.closest(".result-card");
        const card = originalCard.cloneNode(true);

        const downloadButton = card.querySelector(".download-card-btn");

        if (downloadButton) {
            downloadButton.remove();
        }

        card.style.width = "540px";
        card.style.height = "960px";
        card.style.aspectRatio = "9 / 16";
        card.style.position = "fixed";
        card.style.left = "-10000px";
        card.style.top = "0";
        card.style.display = "flex";
        card.style.flexDirection = "column";
        card.style.overflow = "hidden";

        const image = card.querySelector(".result-image");
        image.style.width = "100%";
        image.style.height = "480px";
        image.style.flex = "0 0 480px";
        image.style.objectFit = "cover";

        const content = card.querySelector(".result-card-content");

        content.style.flex = "1";
        content.style.padding = "30px";
        content.style.overflow = "visible";

        content.querySelector(".category").style.fontSize = "24px";
        content.querySelector("h2").style.fontSize = "42px";
        content.querySelectorAll("p")[1].style.fontSize = "28px";
        content.querySelectorAll("p")[1].style.lineHeight = "1.4";

        document.body.appendChild(card);

        try {

            const canvas = await html2canvas(card, {
                scale: 2,
                useCORS: true,
                backgroundColor: "#fbf8ff"
            });

            const link = document.createElement("a");

            link.href = canvas.toDataURL("image/png");
            link.download = `SoulSpectrum-Card-${index + 1}.png`;

            link.click();

        } finally {
            card.remove();
        }

    });

});
const createAllInOneBtn = document.getElementById("createAllInOneBtn");
const allInOneCard = document.getElementById("allInOneCard");

createAllInOneBtn.addEventListener("click", () => {

    const cardItems = resultItems.map(item => `
        <div class="all-in-one-item"
             style="background-image: url('${item.image}')">

            <div class="all-in-one-item-content">
                <p>${item.category}</p>
                <h3>${item.name}</h3>
            </div>

        </div>
    `).join("");

    allInOneCard.innerHTML = `
        <div class="all-in-one-design">

            <div class="all-in-one-branding">
    <h1>✦ SoulSpectrum ✦</h1>
    <p>You in a unique way.</p>
</div>

<div class="all-in-one-hero"
     style="background-image: url('${resultItems[0].image}')">

    <p>Your Personality Profile</p>
<h2>${bestProfile.name}</h2>

</div>

            <div class="all-in-one-grid">
                ${cardItems}
            </div>

            <p class="all-in-one-tagline">
                Every shade tells a story about you.
            </p>

        </div>
    `;

});
  // DOWNLOAD ALL-IN-ONE CARD

document.getElementById("downloadAllInOneBtn").addEventListener("click", async () => {

    const card = document.querySelector(".all-in-one-design");

    const canvas = await html2canvas(card, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#FFF6E8"
    });

    const link = document.createElement("a");

    link.href = canvas.toDataURL("image/png");
    link.download = "SoulSpectrum-All-in-One.png";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

});
}
