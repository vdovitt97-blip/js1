let num5 = prompt("Введіть п'ятизначне число");

if (num5[0] === num5[4] && num5[1] === num5[3]) {
    alert("Паліндром");
} else {
    alert("Не паліндром");
}
