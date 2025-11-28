let year = +prompt("Введіть рік");

if (year % 400 === 0) {
    alert("Високосний");
} else if (year % 100 === 0) {
    alert("Не високосний");
} else if (year % 4 === 0) {
    alert("Високосний");
} else {
    alert("Не високосний");
}
