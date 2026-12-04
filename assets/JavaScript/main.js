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
    card.className = "flex flex-col border border-border rounded-2xl cursor-pointer"
    card.setAttribute("data-index", i)
    card.addEventListener("click", function () {
        detailPanel(this);
    });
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
                         population: ${populationExist}M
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
const liParent = document.getElementById("liParent")
const allLi = liParent.querySelectorAll("li")


// ------- all
all.addEventListener("click", () => {

    cardsGrid.innerHTML = ""

    finalData.forEach((val, i) => {
        cardRender(i)
    })
    foundCount = finalData.length
    counter.innerText = foundCount

    allLi.forEach((val) => {
        val.classList.remove("activeTheme")
    })

    all.classList.add("activeTheme")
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

    allLi.forEach((val) => {
        val.classList.remove("activeTheme")
    })
    america.classList.add("activeTheme")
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

    allLi.forEach((val) => {
        val.classList.remove("activeTheme")
    })
    africa.classList.add("activeTheme")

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

    allLi.forEach((val) => {
        val.classList.remove("activeTheme")
    })
    asia.classList.add("activeTheme")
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

    allLi.forEach((val) => {
        val.classList.remove("activeTheme")
    })
    europe.classList.add("activeTheme")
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

    allLi.forEach((val) => {
        val.classList.remove("activeTheme")
    })
    oceania.classList.add("activeTheme")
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




// ------- DETAIL PANEL ------- //
function detailPanel(element) {

    const indexOfSelectedCountry = element.getAttribute("data-index")
    const selectedCountry = finalData[indexOfSelectedCountry]
    console.log(selectedCountry);


    // ------- STORING DETAILS OF EACH COUNTRY
    const detailFlag = selectedCountry.flag?.url_png || "assets/Images/placeHolder.PNG";
    const detailName = selectedCountry.names?.common || "Unknown";
    const detailOfficialName = selectedCountry.names?.official || "Unknown";
    const detailContinent = selectedCountry.continents?.[0] || "Unknown";
    const detailCapital = selectedCountry.capitals?.[0]?.name || "N/A";
    let detailPopulation = selectedCountry.population || 0;
    detailPopulation = (detailPopulation / 1000000).toFixed(2);
    const detailArea = selectedCountry.area?.kilometers || "N/A";
    const detailRegion = selectedCountry.region || "N/A";
    const detailSubregion = selectedCountry.subregion || "N/A";
    const detailLanguages = selectedCountry.languages?.[0]?.name || "N/A";
    const detailCurrencies = selectedCountry.currencies?.[0]?.name || "N/A";
    const detailTimezones = selectedCountry.timezones || [];
    const detailBorder = selectedCountry.borders || [];
    const borderCountriesAmount = detailBorder.length;
    const detailDrivingSide = selectedCountry.cars?.driving_side || "N/A";
    const detailStartOfWeek = selectedCountry.date?.start_of_week || "N/A";
    const detailUNMember = selectedCountry.memberships?.un ?? false;
    const detailLandlocked = selectedCountry.landlocked ?? false;

    // ------- CREATING THE DETAIL PANEL
    const detailPanelPopUp = document.createElement("div");
    detailPanelPopUp.className = ` fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4`;
    const detailPanel = document.createElement("div");
    detailPanel.className = ` relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-900 p-6 shadow-2xl`;
    detailPanel.innerHTML = `
        <div class="space-y-8">

            <!-- HEADER -->
            <div class="flex flex-col sm:flex-row items-center gap-6 pr-10">
                <img src="${detailFlag}" alt="Country Flag" class="w-40 rounded-lg shadow-md">

                <div class="text-center sm:text-left">
                    <h2 class="text-3xl text-black font-bold">${detailName}</h2>
                    <p class="mt-2 text-sm text-zinc-500 dark:text-zinc-400">${detailOfficialName}</p>
                    <span class="inline-block mt-3 rounded-full bg-blue-100 dark:bg-blue-950 px-3 py-1 text-sm text-blue-600 dark:text-blue-400">${detailContinent}</span>
                </div>
            </div>

            <!-- OVERVIEW -->
            <section>
                <h3 class="mb-4 text-xl text-black font-semibold">Overview</h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Capital</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailCapital}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Population</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailPopulation} Million</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Area</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailArea} km²</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Region</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailRegion}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Subregion</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailSubregion}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Languages</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailLanguages}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4 sm:col-span-2">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Currencies</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailCurrencies}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4 sm:col-span-2">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Timezones</p>
                        <p class="mt-1 text-zinc-500 dark:text-zinc-400 font-semibold">${detailTimezones}</p>
                    </div>

                </div>
            </section>

            <!-- GEOGRAPHY -->
            <section>
                <h3 class="mb-4 text-xl text-black dark:text-white font-semibold">Geography</h3>

                <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">

                    <div class="flex items-center justify-between">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Border Countries</p>
                        <span class="text-xs font-semibold text-zinc-500 dark:text-zinc-400">${borderCountriesAmount} Countries</span>
                    </div>

                    <div id="borderCountriesContainer" class="mt-3 flex flex-wrap gap-2">
                        <!-- Border country buttons will be added here -->
                    </div>

                </div>
            </section>

            <!-- ADDITIONAL INFORMATION -->
            <section>
                <h3 class="mb-4 text-xl text-black font-semibold">Additional Information</h3>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 *:capitalize">

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Driving Side</p>
                        <p class="mt-1 text-zinc-500 font-semibold">${detailDrivingSide}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Start of Week</p>
                        <p class="mt-1 text-zinc-500 font-semibold">${detailStartOfWeek}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">UN Member</p>
                        <p class="mt-1 text-zinc-500 font-semibold">${detailUNMember}</p>
                    </div>

                    <div class="rounded-xl bg-zinc-100 dark:bg-zinc-800 p-4">
                        <p class="text-sm text-zinc-500 dark:text-zinc-400">Landlocked</p>
                        <p class="mt-1 text-zinc-500 font-semibold">${detailLandlocked}</p>
                    </div>

                </div>
            </section>

        </div>`

    // ------- ADD BORDERING COUNTRIES 
    const borderCountriesContainer = detailPanel.querySelector("#borderCountriesContainer");
    detailBorder.forEach((border) => {
        const borderBtn = document.createElement("button");
        borderBtn.className = ` rounded-lg bg-white dark:bg-zinc-700 px-3 py-2 text-black/60 text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-600`;
        borderBtn.textContent = border;
        borderCountriesContainer.append(borderBtn);
    });

    // ------- CLOSING THE DETAIL PANEL POP UP 
    const closeBtn = document.createElement("button");
    closeBtn.className = ` absolute right-4 top-4 size-9 rounded-full bg-zinc-100 dark:bg-black text-black cursor-pointer hover:bg-black duration-400 hover:text-white text-xl`;
    closeBtn.innerHTML = "&times;";
    closeBtn.setAttribute("aria-label", "Close details");

    closeBtn.addEventListener("click", () => {
        detailPanelPopUp.remove();
    });

    detailPanelPopUp.addEventListener("click", (e) => {
        if (e.target === detailPanelPopUp) {
            detailPanelPopUp.remove();
        }
    });

    detailPanel.append(closeBtn);
    detailPanelPopUp.append(detailPanel);
    document.body.append(detailPanelPopUp);
}

// ------- GO TO TOP ------- //
const goToTop = document.getElementById("goToTop")

addEventListener("scroll", () => {
    const topDistance = pageYOffset
    if (topDistance >= 300) {
        goToTop.classList.remove("hidden")
    } else {
        goToTop.classList.add("hidden")
    }
})

goToTop.addEventListener("click", () => {
    scrollTo({
        top: 0,
        behavior: "smooth"
    })
})




























// ------- TEST AREA ------- //
const logo = document.getElementById("logo")
logo.addEventListener("click", () => {
    console.log(finalData[8]);


})