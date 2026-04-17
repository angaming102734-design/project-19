let arr = [1,3,2,4];
let arr12 = [1,3,2,4];

let arr1 =arr.map(num => num *4);
console.log('Map',arr1);

let filter =arr12.filter(i => i + 1 );
console.log('filter After',filter);


let fillter =arr.filter(num1 => num1 -3);
console.log('filter Before',fillter);

let text = "Hello world";

console.log('includes',text.includes("world"));
// console.log(text.includes("World")); 
let push =[2,3,5,8]

push.push(9);
console.log('push',push);

let pop =[2,3,5,8]

pop.pop();
console.log('pop',pop);

let slice =[2,3,5,8];
slice.slice(1,3,);
console.log(slice);
