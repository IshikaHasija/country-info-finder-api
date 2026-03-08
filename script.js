const searchBtn = document.getElementById("search-btn");
const countryInp = document.getElementById("country-inp");
const result = document.getElementById("result");

searchBtn.addEventListener("click", async () => {
    let countryName = countryInp.value;
    let finalURL = `https://restcountries.com/v3.1/name/${countryName}?fullText=true`;
    
    try {
        const response = await fetch(finalURL);
        const data = await response.json();

            const country = data[0];
            
            const currencyKey = Object.keys(country.currencies)[0];
            const currency = country.currencies[currencyKey];

            const languages = Object.values(country.languages).toString().split(",").join(", ");

            result.innerHTML = `
                <img src="${country.flags.svg}" class="flag-img">
                <h2 class="country-name">${country.name.common}</h2>
                
                <div class="data-wrapper">
                    <h4>Region:</h4>
                    <span>${country.region}</span>
                </div>

                <div class="data-wrapper">
                    <h4>Population:</h4>
                    <span>${country.population.toLocaleString()}</span>
                </div>

                <div class="data-wrapper">
                    <h4>Currency:</h4>
                    <span>${currency.name} (${currency.symbol})</span>
                </div>

                <div class="data-wrapper">
                    <h4>Languages:</h4>
                    <span>${languages}</span>
                </div>
            `;
    } catch (error) {
            if (countryName.length == 0) {
                result.innerHTML = `<h3>The input field cannot be empty</h3>`;
            } else {
                result.innerHTML = `<h3>Please enter a valid country name.</h3>`;
            }
    }
});