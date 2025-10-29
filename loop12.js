// print first 5 odd number only 
// write a loop from 1 to 100 that :
// prints only 5 off numbers 
// then stops the loop 
// use both if , continue , and a counter + break 
let count = 0;
for(let i = 1; i <= 100; i++){
    if(i%2 === 1){
        count++;
        console.log(i);
    }
    if(count === 5) break;
}