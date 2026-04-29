const convertButton = document.querySelector(".convert-button");
const currencySelectFrom = document.querySelector(".currency-select-from");
const currencySelectTo = document.querySelector(".currency-select-to");
const inputCurrency = document.querySelector(".input-currency");

const currencies = {
  real: {
    name: "Real Brasileiro",
    image: "./assets/br.png",
    locale: "pt-BR",
    currency: "BRL",
    valueInReal: 1,
  },
  dollar: {
    name: "Dólar Americano",
    image: "./assets/usa.png",
    locale: "en-US",
    currency: "USD",
    valueInReal: 5.5,
  },
  euro: {
    name: "Euro",
    image: "./assets/euro.png",
    locale: "de-DE",
    currency: "EUR",
    valueInReal: 6,
  },
  libra: {
    name: "Libra",
    image: "./assets/libra.png",
    locale: "en-GB",
    currency: "GBP",
    valueInReal: 7,
  },
  bitcoin: {
    name: "Bitcoin",
    image: "./assets/bitcoin.png",
    locale: "en-US",
    currency: "BTC",
    valueInReal: 350000,
  },
};

function formatCurrency(value, currency) {
  if (currency === "bitcoin") {
    return `₿ ${value.toFixed(8)}`;
  }

  return new Intl.NumberFormat(currencies[currency].locale, {
    style: "currency",
    currency: currencies[currency].currency,
  }).format(value);
}

function cleanInputValue(value) {
  return Number(
    value
      .replace("R$", "")
      .replace("US$", "")
      .replace("€", "")
      .replace("£", "")
      .replace("₿", "")
      .replace(/\./g, "")
      .replace(",", ".")
      .trim(),
  );
}

function convertValues() {
  const inputValue = cleanInputValue(inputCurrency.value);

  if (isNaN(inputValue) || inputValue <= 0) {
    alert("Digite um valor válido");
    return;
  }

  const fromCurrency = currencySelectFrom.value;
  const toCurrency = currencySelectTo.value;

  const valueInReal = inputValue * currencies[fromCurrency].valueInReal;
  const convertedValue = valueInReal / currencies[toCurrency].valueInReal;

  document.querySelector(".currency-value-to-convert").innerHTML =
    formatCurrency(inputValue, fromCurrency);

  document.querySelector(".currency-value").innerHTML = formatCurrency(
    convertedValue,
    toCurrency,
  );
}

function changeCurrency() {
  const fromCurrency = currencySelectFrom.value;
  const toCurrency = currencySelectTo.value;

  document.getElementById("currency-name-from").innerHTML =
    currencies[fromCurrency].name;

  document.querySelector(".currency-img-from").src =
    currencies[fromCurrency].image;

  document.getElementById("currency-name-to").innerHTML =
    currencies[toCurrency].name;

  document.querySelector(".currency-img-to").src = currencies[toCurrency].image;

  convertValues();
}

currencySelectFrom.addEventListener("change", changeCurrency);
currencySelectTo.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValues);

changeCurrency();
