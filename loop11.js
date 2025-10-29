// ? skip multiples of 3 
// write a loop from 1 to 20 that :
// skips numbers divisible by 3
// prits all others 
// use continue 

for(let i = 1; i <= 20; i++){
    if(i%3 === 0) continue;
    console.log(i);
}