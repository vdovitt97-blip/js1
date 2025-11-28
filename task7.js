let sum = +prompt("Введіть суму покупки");
let total;

if (sum >= 500) {
    total = sum * 0.93;
} else if (sum >= 300) {
    total = sum * 0.95;
} else if (sum >= 200) {
    total = sum * 0.97;
} else {
    total = sum;
}

alert(total);
