let inp1 = document.querySelector(".val1");
let inp2 = document.querySelector(".val2");
let valuta1 = document.querySelector(".valuta1");
let valuta2 = document.querySelector(".valuta2");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
  let val1 = Number(inp1.value);
  let v1 = valuta1.value;
  let v2 = valuta2.value;

  if (v1 === "USD" && v2 === "RUB") {
    inp2.value = val1 * 80;
  }
  if (v1 === "RUB" && v2 === "USD") {
    inp2.value = val1/ 80;
  }
   if (v1 === "USD" && v2 === "AZN") {
    inp2.value = val1 * 1.7;
  }
  if (v1 === "AZN" && v2 === "USD") {
    inp2.value = val1 / 1.7;
  }
  if (v1 === "RUB" && v2 === "AZN") {
    inp2.value = val1 /45;
  }
  if (v1 === "AZN" && v2 === "RUB") {
    inp2.value = val1 *45;
  }
});

let nums = document.querySelectorAll(".num");

nums.forEach((num) => {
  let target = +num.innerText; 
  let count = 0;               
  num.innerText = 0;

  let interval = setInterval(() => {
    count++;
    num.innerText = count;
    if (count >= target) {
      clearInterval(interval);
    }
  }, 20); 
});
