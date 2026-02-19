// Make a function that takes an array as an input and displays the sum of that array
// Make a function that takes an array as an input and displays the average of that array
// Make a function that takes an array as an input and displays the maximum value
// Make a function that takes an array as an input and displays the minimum value
// Make a function that takes an array of letters as input , you have to display the count of vowels  ['a' , 'v' , 'b' , 'c']

//SUM FUNCTION

function sumOfNumbers(numbers)
{   let sum = 0;
    for(let i = 0; i <= numbers.length - 1; i++)
        {
            sum = sum + numbers[i];
        }
        return sum
}

let myNumbers = [2 , 3 , 4007 , 21 , 900 , -4 , 89 , 100 , 50035];

sumOfNumbers(myNumbers);

// //AVG FUNCTION

// function avgOfNumbers(numbers)
// {   let sum = 0;
//     for(let i = 0; i <= numbers.length - 1; i++)
//         {
//             sum = sum + numbers[i];
//         }
//         return sum / numbers.length
// }

// let myNumbers = [18 , 9 , 63 , 90 , 72 , 54 , 36 , 81 , 54];

// avgOfNumbers(myNumbers);

// //MAX NUMBER FUNCTION

// function maxOfNumbers(numbers)
// {
//     let max = 0;
//    for(let i = 0; i < numbers.length; i++)
//     {
//         if(numbers[i] > max)
//         {
//         max = numbers[i];
//         }
//     } 
//     console.log(max)
// }

// let myNumbers = [18 , 9 , 63 , 90 , 72 , 54 , 36 , 81, 105874 , 54];

// maxOfNumbers(myNumbers);

// //MIN NUMBER FUNCTION

// function minOfNumbers(numbers)
// {
//     let min = 2000000;
//    for(let i = 0; i < numbers.length; i++)
//      {
//         if(numbers[i] < min)
//         {
//          min = numbers[i];
//          }
//      } 
//    console.log(min)
// }

// let myNumbers = [18 , 9 , 63 , 90 , 4 , 72 , 54 , 36 , 81, 105874 , 54];

// minOfNumbers(myNumbers);

// //ARRAY VOWEL COUNT

// function vowelCount(letters)
// {
//     let count = 0;
//     const vowels = "aeiouAEIOU";
//     for(let i = 0; i < letters.length; i++)
//     {
//         if(vowels.includes(letters[i]))
//         {
//             count++;
//         }
//     }
//         return count;
// }

// let myLetters = ['A' , 'E' , 'I' , 'O' , 'U' , 'D' , 'G' , 'L' , 'Z' , 'Y' , 'Q' , 'V']

// console.log(vowelCount(myLetters));
