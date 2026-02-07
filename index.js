const axios = require("axios");
require("dotenv").config();

const getExchangeRate = async (baseCurrency, currency) => {
  try {
    const response = await axios.get(
      `https://api.freecurrencyapi.com/v1/latest?apikey=${process.env.API_KEY}&currencies=${currency}&base_currency=${baseCurrency}`,
    );

    const exchangeRate = response.data.data[currency];

    return exchangeRate;
  } catch (error) {
    throw new Error("Unable to get currency");
  }
};

const getCountries = async (currency) => {
  try {
    const response = await axios.get(`https://restcountries.com/v3.1/currency/${currency}`);

    const countries = response.data.map((country) => country.name.common);

    return countries;
  } catch (error) {
    throw new Error("Unable to get countries");
  }
};

const convertCurrency = async (amount, baseCurrency, currency) => {
  const exchangeRate = await getExchangeRate(baseCurrency, currency);
  const countries = await getCountries(currency);

  if (isNaN(amount)) {
    throw new Error("Unable to get amount");
  }

  const result = (amount * exchangeRate).toFixed(2);
  const output = `${amount} ${baseCurrency} is worth ${result} ${currency}. You can spent these in the following countries: ${countries}`;

  return output;
};

convertCurrency(10, "EUR", "KRW")
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message));
