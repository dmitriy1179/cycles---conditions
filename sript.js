//1.1
const age = +prompt("How old are you?");

if (0 < age && age <= 11) {
  alert("You are a child");
  console.log(0 < age <= 11)
}
else if (12 <= age && age <= 17) {
  alert("You are a teenager");
}
else if (18 <= age && age <= 59) {
  alert("You are an adult");
}
else if (60 <= age && age <= 100) {
  alert("You are a pensioner");
}
else {
  alert("You entered an incorrect age");
}

//1.2
const digit = +prompt("Enter a number from 1 to 9");

switch(digit) {
  case(1):
  alert("!");
  break
  case(2):
  alert("@");
  break
  case(3):
  alert("#");
  break
  case(4):
  alert("$");
  break
  case(5):
  alert("%");
  break
  case(6):
  alert("^");
  break
  case(7):
  alert("&");
  break
  case(8):
  alert("*");
  break
  case(9):
  alert("(");
  break
  case(0):
  alert(")");
  break
  default:
    alert("You entered an incorrect number");
} 

//1.3
let num1 = +prompt("Enter the first number in the range");
let num2 = +prompt("Enter the second number in the range");
let difference;

if (num1 < num2) {
  difference = num2 - num1;
  for (let i = 1; i <= difference; i++) {
    num1 = num1 + num2;
    num2--;
  }
  alert(`Sum of numbers in a given range ${num1}`);
}
else if (num2 < num1) {
  difference = num1 - num2;
  for (let i = 1; i <= difference; i++) {
    num2 = num2 + num1;
    num1--;
  }
  alert(`Sum of numbers in a given range ${num2}`);
}
else {
  alert("You have entered an invalid range");
}

//1,4
let digit1 = +prompt("Enter first number");
let digit2 = +prompt("Enter second number");
let divider;

if (digit1 < digit2) {
  divider = digit1;
  while ((digit1 % divider) || (digit2 % divider)) {
    divider--;
  }
  alert(`greatest divisor ${divider}`)
}

if (digit1 > digit2) {
  divider = digit2;
  while ((digit1 % divider) || (digit2 % divider)) {
    divider--;
  }
  alert(`greatest divisor ${divider}`)
}

//1.5
const arrNumbers = [];
let num = +prompt("Enter number");
let divider1 = num;

if (!Number.isNaN(+num) && !Number.isNaN(parseInt(num))) {
  while (divider1 != 0) {
    if (!(num % divider1)) {
      arrNumbers.push(divider1)
    }
    divider1--
  }
  alert(`Divisors of the entered number: ${arrNumbers.join(", ")}`);
} else {
  alert("You entered an incorrect meaning")
}

//2.1
let num3 = prompt("Enter a number:");

if (!Number.isNaN(+num3) && !Number.isNaN(parseInt(num3))) {
  let isPalindrome = num3 === num3.split('').reverse().join('');
  alert(isPalindrome ? "The number is a palindrome." : "The number is not a palindrome.");
} else {
  alert("You entered an incorrect meaning");
}

//3.2
let arr = []

for (let i = 0; i <= 9; i++) {
  arr[i] = []
  for (let x = 0; x <= 9; x++) {
    arr[i][x] = (i + 1) * (x + 1)
  }
}

let table = `<table>\n`

for (let i = 0; i < arr.length; i++) {
  table += `<tr>\n`
  for (let x = 0; x < arr[i].length; x++) {
    table += `<td>${arr[i][x]}</td>\n`
  }
  table += `</tr>\n`
}
table += `</table>\n`
document.write(table)