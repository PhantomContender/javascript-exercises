//SCOPE for variables
//Types: Global, function, and block {}


// let globalVar = 5;
// let a = 10;

// function add()
// {
//     let age = 50;
//     console.log(globalVar);
//     globalVar = 100
//     if(age > 18)
//     {
//         let isAdult = true;
//         console.log(isAdult);
//     }
// }

// if(true)
// {
//     console.log(globalVar);
// }

// add();

// console.log('Start');

// function task()
// {
//     console.log('Task Running...');
// }

// task();

// console.log('End');
// ///////////////////////////////////////////////////////////////////////////////////////

// function placeOrder()
// {
//     return new Promise (function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Order Placed');
//             resolve();
//         }, 1000)
//     })
// }

// // //CALLBACK FUNCTIONS

// function prepareFood()
// {
//     return new Promise (function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Food Preparing...');
//             resolve();
//         }, 5000)
//     })
// }

// function packingFood(callback)
// {
//     return new Promise (function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Packing Food...');
//             reject('Order Incomplete');
//         }, 2000)
//     })
// }

// function deliver(callback)
// {
//     return new Promise (function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Delivering Food...');
//             resolve();
//         }, 2000)
//     })
// }

// // function deliver(callback)
// // {
// //     setTimeout(function()
// // {
// //     console.log('Food Delivered');
// //     callback();
// // } , 2000)
// // }

// //PROMISE is an object that reps a state of a function (pending, resolved, or rejected)

// // placeOrder()
// //     .then(prepareFood)
// //     .then(packingFood)
// //     .then(deliver)
// //     .then(function()
// // {
// //     console.log('Payment Recieved...');
// // })
// //ASYNC / AWAIT

// async function handleOrder()
// {
//     await placeOrder();
//     await prepareFood();
//     await packingFood();
//     await deliver();
//     console.log('Payment Recieved!!!');
// }

// handleOrder().catch(error => console.log(error));

// function washClothes(callback)
// {
//         setTimeout(function()
//         {
//             console.log('Washing Clothes...');
//             resolve();
//         }, 1000)
// }   

// function dryClothes(callback)
// {
//         setTimeout(function()
//         {
//             console.log('Drying Clothes...');
//             resolve();
//         }, 3000)
// }

// function foldClothes(callback)
// {
//     setTimeout(function()
//         {
//             console.log('Folding Clothes...');
//             resolve();
//         }, 5000)
// }


// function washClothes(callback)
// {
//     return new Promise(function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Washing Clothes...');
//             resolve();
//         }, 1000)
//     })
// }   

// function dryClothes(callback)
// {
//  return new Promise(function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Drying Clothes...');
//             resolve();
//         }, 3000)
//     })
// }

// function foldClothes(callback)
// {
//  return new Promise(function(resolve, reject)
//     {
//         setTimeout(function()
//         {
//             console.log('Folding Clothes...');
//             resolve();
//         }, 5000)
//     })
// }
// let anotherPromise = new Promise(function(resolve , reject){
//     resolve("I'm going to be resolved!");

//     reject(new Error("Will this be ignored?"))
//     resolve("Ignored?");
// });

// //.then()
//     let loading = false
//     const promise = new Promise((resolve, reject) => {
//         loading = true;
//         resolve("I got resolved!")

//     });

//     promise.then(
//         (result) => {console.log(result)},
//         // (error) => {console.error(error)}
//     ).catch(
//         (error) => {console.error(error)}
//     ).finally(
//         () => {
//             loading = false;
//         }
//     );

//     //Promise Chain
//     //Rule 1: Every promise gives a .then() handler.  Every reject promise give a .catch() handler.
//     //Rule 2: .then mainly used for: return another promise, return any other val from a synch operation, or can throw an error.
//     //Rule 3: You can rethrow from a .catch() handler to handle the error later.  In this case, control will go to next closest .catch() handler.
//     //Rule 4: Unlike .then() or .catch(), .finally() doesn't process values. Just passes result to the next handler.
//     //Rule 5: Using .then() multiple times on a single Promise is not chaining.

//     //Returning a Promise from the .then() handler

//     let getUser = new Promise(function(resolve, reject){
//         const user = {
//             name: 'John Doe',
//             email: 'jdoe@gmail.com',
//             password: 'jdoe.password',
//             permissions: ['db' , 'dev']
//         };
//         resolve(user);
//     });

//     getUser.then(function(user) {
        
//         console.log(`Got user ${user.name}`);

//         return new Promise(function(resolve, reject){
//                 setTimeout(function(){
//                     resolve('Bangalore')
//                 }, 2000)
//         })
//     })
//     .then((address) => {
//         console.log(`User address is ${address}`);
//     })

//     //Return a .catch() handler

//     getUser
//     .then(function(user) {

//         console.log(`Got user ${user.name}`);

//         if(!user.permissions.includes("hr")){
//             throw new Error("You are not allowed to access the HR module.");
//         }

//         return user.email;
//         })
//         .then((email) => {
//             console.log(`User email is ${email}`);
//         })
//         .catch((error) => {
//             console.error(error);
//         })

// //Handling Multiple Promises

// //promise.all([])

//API - application programmable interface (transfers info between sites, languages, etc)
// xml (older) and json (newer) are the formats API uses

let api_key = 'kbMCfsEFxEQv3nuQByWTYGbtX5W357l3';

async function loadGiphs() 
{
    let topic = document.getElementById('newTopic').value;
    let giphy_api_url = `https://api.giphy.com/v1/gifs/search?api_key=${api_key}&q=${topic}&limit=25&offset=0&rating=g&lang=en`;

    let response = await fetch(giphy_api_url);
    let data = await response.json();
    
    const container = document.getElementById('img-container');
    container.innerHTML = '';

    data.data.forEach(gif => {
        let img = document.createElement('img');
        img.setAttribute('src', gif.images.fixed_height.url);
        container.appendChild(img);
    });
}

// let api_url = 'https://jsonplaceholder.typicode.com/users';

// async function loadData()
// {
//     console.log('Started Loading Data');
//     let response = await fetch(api_url);
//     let users = await response.json();

//     let html = ''
//     users.forEach(user => {
//         html += `
//         <tr>
//             <td> ${user.id} </td>
//             <td> ${user.name} </td>
//             <td> ${user.email} </td>
//             <td> ${user.address.city} </td>
//             <td> ${user.company.name} </td>
//         </tr>
//         `
//     });
//     let tableBody = document.getElementById('user-data');
//     tableBody.innerHTML = html;
//     console.log('Completed');
// }

