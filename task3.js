let n = prompt("Введіть тризначне число");

let a = n[0];
let b = n[1];
let c = n[2];

if (a === b || a === c || b === c) {
    alert("Є однакові цифри");
} else {
    alert("Немає однакових цифр");
}
