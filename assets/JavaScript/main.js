const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

async function getCountries() {
    const cachedCountries = localStorage.getItem('countries');

    if (cachedCountries) {
        return JSON.parse(cachedCountries);
    }

    try {
        const countries = [];
        let offset = 0;
        const limit = 100;
        let hasMore = true;

        while (hasMore) {
            const response = await fetch(
                `${API_URL}?limit=${limit}&offset=${offset}`,
                {
                    headers: {
                        Authorization: `Bearer ${API_KEY}`,
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();
            const batch = data.data.objects;

            countries.push(...batch);

            hasMore = data.data.meta.more;
            offset += data.data.meta.count;
        }

        localStorage.setItem('countries', JSON.stringify(countries));

        return countries;

    } catch (error) {
        console.error('API Error:', error);
        return [];
    }
}

// Wait until countries are loaded
const finalData = await getCountries();
const cardsGrid = document.getElementById("cardsGrid")
const empty = document.getElementById("empty")
let card

// ------- RENDER FLAG ------- //
function cardRender(i) {

    let flagExist = finalData[i].flag?.url_png || "assets/Images/placeHolder.PNG"
    let nameExist = finalData[i].names?.common || "Unknown"
    let capitalExist = finalData[i].capitals?.[0]?.name || "Unknown"
    let continentExist = finalData[i].continents?.[0] || "Unknown"
    let populationExist = finalData[i].population ?? "Unknown"

    if (capitalExist == undefined) return
    populationExist = (populationExist / 1000000).toFixed(2);

    card = document.createElement("li")
    card.className = "flex flex-col border border-border rounded-2xl"
    card.innerHTML = `
             <img class="w-full h-40 object-cover rounded-t-2xl" src="${flagExist}" alt="">

             <div class="flex flex-col gap-4 px-2.5 bg-surface rounded-b-2xl py-1.5">
                 <h6 class="text-text font-semibold text-2xl capitalize">${nameExist}</h6>

                 <div class="flex flex-col pl-3 gap-1.5 **:text-text-secondary *:capitalize *:flex *:gap-1.5 *:items-center">
                     <span>
                         <i class="icon text-text!"></i>
                         ${capitalExist}
                     </span>

                     <span>
                         <i class="icon text-text!"></i>
                         ${continentExist}
                     </span>

                     <span>
                         <i class="icon text-text!"></i>
                         popiulation: ${populationExist}M
                     </span>
                 </div>
             </div>`

    cardsGrid.append(card)
}

// ------- RENDER EMPTY STATE ------- //
function emptyState() {
    cardsGrid.innerHTML = ""
    card = document.createElement("div")
    card.innerHTML = `
            <h2>Nothing found!</h2>`
    empty.append(card)
}


// ------- FIRST DISPLAY ------- //
const cardsToRender = [
    "United States",
    "United Kingdom",
    "Japan",
    "Canada",
    "Germany",
    "France",
    "Italy",
    "Australia"
]

let index = []
cardsToRender.forEach((val, i) => {
    finalData.forEach((item, t) => {
        if (val.toLowerCase() == item.names?.common.toLowerCase()) {
            index[i] = t
        }
    })

})

index.forEach((val) => {
    cardRender(val)
})

// ------- SEARCH ENGINE ------- //
const search = document.getElementById("search")
const counter = document.getElementById("counter")
let searchedCountry
let foundCount
search.addEventListener("input", () => {
    foundCount = 0
    cardsGrid.innerHTML = "";
    searchedCountry = search.value
    empty.classList.add("hidden");

    finalData.forEach((val, i) => {
        if (val.names?.common.toLowerCase().includes(searchedCountry.toLowerCase()) ||
            val.capitals?.[0]?.name?.toLowerCase().includes(searchedCountry.toLowerCase()) ||
            val.continents[0]?.toLowerCase().includes(searchedCountry.toLowerCase())) {
            cardRender(i)
            foundCount++
        };
        counter.innerText = foundCount

    })


    if (foundCount === 0) {
        empty.innerHTML = "";
        emptyState();
        empty.classList.remove("hidden");
    }

    if (searchedCountry === "" || searchedCountry === undefined) {
        cardsGrid.innerHTML = ""
        index.forEach((val) => {
            cardRender(val)
        })
        foundCount = 8
    }
    counter.innerText = foundCount

})

// ------- CONTINENTS SORT ------- //
const all = document.getElementById("all")
const america = document.getElementById("america")
const africa = document.getElementById("africa")
const asia = document.getElementById("asia")
const europe = document.getElementById("europe")
const oceania = document.getElementById("oceania")

// ------- all
all.addEventListener("click", () => {

    cardsGrid.innerHTML = ""

    finalData.forEach((val, i) => {
        cardRender(i)
    })
    foundCount = finalData.length
    counter.innerText = foundCount
})

// ------- america
america.addEventListener("click", () => {
    const selectValue1 = "north " + america.querySelector("span").textContent
    const selectValue2 = "south " + america.querySelector("span").textContent

    cardsGrid.innerHTML = ""

    search.value = ""
    const americaCountries = finalData.filter((val, i) => {
        return val.continents[0]?.toLowerCase() == selectValue1 || val.continents[0]?.toLowerCase() == selectValue2
    })
        .map((val) => finalData.indexOf(val))

    americaCountries.forEach((val) => {
        cardRender(val)
    })
    foundCount = americaCountries.length
    counter.innerText = foundCount
})

// ------- africa
africa.addEventListener("click", () => {
    const selectValue = africa.querySelector("span").textContent
    cardsGrid.innerHTML = ""

    search.value = ""
    const afrcanCountries = finalData.filter((val) => {
        return val.continents[0]?.toLowerCase() == selectValue

    })
        .map((val) => finalData.indexOf(val))

    afrcanCountries.forEach((val) => {
        cardRender(val)
    })
    foundCount = afrcanCountries.length
    counter.innerText = foundCount

})

// ------- asia
asia.addEventListener("click", () => {
    const selectValue = asia.querySelector("span").textContent
    cardsGrid.innerHTML = ""
    search.value = ""
    const asiaCountries = finalData.filter((val) => {
        return val.continents[0]?.toLowerCase() == selectValue

    })
        .map((val) => finalData.indexOf(val))

    asiaCountries.forEach((val) => {
        cardRender(val)
    })
    foundCount = asiaCountries.length
    counter.innerText = foundCount
})

// ------- europe
europe.addEventListener("click", () => {
    const selectValue = europe.querySelector("span").textContent
    cardsGrid.innerHTML = ""
    search.value = ""
    const europeCountries = finalData.filter((val) => {
        return val.continents[0]?.toLowerCase() == selectValue

    })
        .map((val) => finalData.indexOf(val))

    europeCountries.forEach((val) => {
        cardRender(val)
    })
    foundCount = europeCountries.length
    counter.innerText = foundCount
})

// ------- oceania
oceania.addEventListener("click", () => {
    const selectValue = oceania.querySelector("span").textContent
    cardsGrid.innerHTML = ""

    search.value = ""
    const oceaniaCountries = finalData.filter((val) => {
        return val.continents[0]?.toLowerCase() == selectValue

    })
        .map((val) => finalData.indexOf(val))

    oceaniaCountries.forEach((val) => {
        cardRender(val)
    })
    foundCount = oceaniaCountries.length
    counter.innerText = foundCount
})

// ------- THEME TOGGLE ------- //
const lightMode = document.getElementById("lightMode")
const darkMode = document.getElementById("darkMode")
const darkHero = document.getElementById("darkHero")
const lightHero = document.getElementById("lightHero")
const body = document.querySelector("body")
const heroSection = document.getElementById("heroSection")

// ------- LIGHT MODE
lightMode.addEventListener(("click"), () => {

    if (!body.classList.contains("light")) {
        body.classList.add("light")
        lightMode.classList.add("activeTheme")
        darkMode.classList.remove("activeTheme")
        darkHero.classList.add("hidden")
        lightHero.classList.remove("hidden")
        heroSection.classList.remove("bgHeroDark")
        heroSection.classList.add("bgHeroLight")

    }

})

// ------- DARK MODE
darkMode.addEventListener(("click"), () => {
    if (body.classList.contains("light")) {
        body.classList.remove("light")
        lightMode.classList.remove("activeTheme")
        darkMode.classList.add("activeTheme")
        lightHero.classList.add("hidden")
        darkHero.classList.remove("hidden")
        heroSection.classList.add("bgHeroDark")
        heroSection.classList.remove("bgHeroLight")
    }
})
































// ------- TEST AREA ------- //
const logo = document.getElementById("logo")
logo.addEventListener("click", () => {
    console.log(finalData[8]);


})