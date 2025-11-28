let age = +prompt("Ваш вік?");

if (age >= 0 && age < 12) {
    alert("Дитина");
} else if (age >= 12 && age < 18) {
    alert("Підліток");
} else if (age >= 18 && age < 60) {
    alert("Дорослий");
} else if (age >= 60) {
    alert("Пенсіонер");
} else {
    alert("Некоректний ввід");
}
