let day = +prompt("День");
let month = +prompt("Місяць");
let year2 = +prompt("Рік");

day = day + 1;

let daysInMonth = 31;

if (month === 2) {
    if ((year2 % 400 === 0) || (year2 % 4 === 0 && year2 % 100 !== 0)) {
        daysInMonth = 29;
    } else {
        daysInMonth = 28;
    }
} else if (month === 4 || month === 6 || month === 9 || month === 11) {
    daysInMonth = 30;
}

if (day > daysInMonth) {
    day = 1;
    month = month + 1;
}

if (month > 12) {
    month = 1;
    year2 = year2 + 1;
}

alert(day + "." + month + "." + year2);
