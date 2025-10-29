// stop at first mi=ultiple of 7
// write a loop from 1 to 100 that:
// prints each number
// stop completely when it finds the first number divisivlbe by 7

for (let i = 1; i <= 100; i++) {
  console.log(i);
  if (i % 7 === 0) {
    break;
  }
}
