let score = 0;

let q1 = prompt("Столиця України? 1 - Київ, 2 - Львів, 3 - Одеса");
if (q1 == "1") {
    score = score + 2;
}

let q2 = prompt("Скільки днів у тижні? 1 - 5, 2 - 7, 3 - 10");
if (q2 == "2") {
    score = score + 2;
}

let q3 = prompt("2 + 2 = ? 1 - 3, 2 - 4, 3 - 5");
if (q3 == "2") {
    score = score + 2;
}

alert(score);
