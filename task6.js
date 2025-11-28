let usd = +prompt("Введіть суму USD");
let to = prompt("В яку валюту перевести? EUR, UAN або AZN");

let eur = 0.9;
let uan = 40;
let azn = 1.7;

if (to === "EUR") {
    alert(usd * eur);
} else if (to === "UAN") {
    alert(usd * uan);
} else if (to === "AZN") {
    alert(usd * azn);
} else {
    alert("Такої валюти немає");
}
