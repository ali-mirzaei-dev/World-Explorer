const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

async function getCountries() {
    const cachedCountries = localStorage.getItem('countries');

    if (cachedCountries) {
        console.log('Loaded from localStorage');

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

            console.log(`Fetched ${countries.length} countries`);
        }

        localStorage.setItem(
            'countries',
            JSON.stringify(countries)
        );

        console.log('All countries saved successfully!');

        return countries;

    } catch (error) {
        console.error('API Error:', error);

        return [];
    }
}
getCountries().then((countries) => {
    console.log('Total countries:', countries.length);
});
