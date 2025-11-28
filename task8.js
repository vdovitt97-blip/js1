let circle = +prompt("Введіть довжину кола");
let square = +prompt("Введіть периметр квадрата");

let diameter = circle / Math.PI;
let side = square / 4;

if (diameter <= side) {
    alert("Коло поміститься");
} else {
    alert("Не поміститься");
}
