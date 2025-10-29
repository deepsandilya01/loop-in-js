// count how many numbers btw 1 to 100 are divisible by both 3 and 5
let count = 0;
for(let i = 1; i <= 100 ; i++){
    if(i%3 === 0 && i%5 === 0){
        console.log(i)
        count++;
    }
}
console.log(`${count} are divisible by 3 and 5`)