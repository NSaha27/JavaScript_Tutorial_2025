/**
 * 
 * Find pairs of numbers from this array, where sum of each pair will be zero -
 * 
 * [-5, -4, -3, -2, 0, 2, 4, 6, 8]
 * 
 */

const arr = [-5, -4, -3, -2, 0, 2, 4, 6, 8];

const foundPair = [];

for(let i = 0; i < arr.length; i++){
  for(let j = arr.length - 1; j > i; j--){
    const sumOfPairs = arr[i] + arr[j];
    if(sumOfPairs === 0){
      foundPair.push([arr[i], arr[j]]);
    }
  }
}

console.log("The pairs are:");
for(let p of foundPair){
  console.log(`(${p.toString()})`);
}