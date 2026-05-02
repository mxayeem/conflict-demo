var numbers = [1, 2, 3, 4, 5, 6];
function sum(n) {
    var summation = 0;

    //summation code goes here 
    for (i = 0; i < numbers.length; i++) { summation += numbers[i]; }
   
    return summation
}
// 2nd commit - with one comment
console.log(sum(numbers));