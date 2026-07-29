const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const message = document.querySelector(".msg");
const swapIcon = document.querySelector(".swap-icon");

for (let select of dropdowns) {
    for (code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if (select.name === "from" && code === "USD") {
            newOption.selected = "selected";
        } else if (select.name === "to" && code === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change", (event) => {
        updateFlag(event.target);
    })
}

const calcExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 0) {
        amtVal = "1";
        amount.value = "1";
    }
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`
    let response = await fetch(URL);
    let data = await response.json();
    let exchangeRate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];

    let finalAmount = exchangeRate * amtVal;
    message.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
}

const updateFlag = (elem) => {
    let currencyCode = elem.value
    let flagName = countryList[currencyCode];
    let newSrcLink = `https://flagsapi.com/${flagName}/flat/64.png`
    let img = elem.parentElement.querySelector("img");
    img.src = newSrcLink;
};

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    calcExchangeRate();
});

window.addEventListener("load", () => {
    calcExchangeRate();
});

swapIcon.addEventListener("click", () => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;

    updateFlag(fromCurr);
    updateFlag(toCurr);

    calcExchangeRate();
});