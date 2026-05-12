
// 1.) make it as a single dimensional array with unique values:-

let myArr = [1,2,3,[34,2,[1,2,3],[[12,3,4,5],[1,2,5,2]]],3,4,[3,[2,[45,[2,4]]]]];

let newArr = [1,2,10,[2,3,4,[5,6,7,[1,10,5,8]]]]

const singleArray = (arr, uniqueArr = {}) => {
    if(!Array.isArray(arr)){
        throw new Error("This is not an Array");
    }

    let result = [];
    for(var i=0; i<arr.length; i++){
        if(Array.isArray(arr[i])){
            result = result.concat(singleArray(arr[i], uniqueArr));
        } else {
            if(!uniqueArr[arr[i]]){
                uniqueArr[arr[i]] = true
                result.push(arr[i]);
            }
        }
    }
    return result;
}

//console.log(singleArray(newArr))

Array.prototype.deleteDuplicate = function(){
    let result = [];
    let seen = {};
    
    if(!Array.isArray(this)){
        throw new Error("This is not an Array");
    }

    for(var i=0; i<this.length; i++){
        if(!seen[this[i]]){
            seen[this[i]] = true;
            result.push(this[i]);
        }
    }

    return result;
}

//console.log([1,2,3,1,2,2,2,2,10,7,7,7,43,2,4].deleteDuplicate());

// console.log(true+true) //2
// console.log(1+true) //2
// console.log(false+false) //0
// console.log(2-1+true) //2
// console.log(true + false) //1

// 2.) Reason why this is happening and how to fix this issue :-

let obj = {
    name:'A',
    address:'B',
    obj1:{
       name:'A1',
       address:'B1',
       obj2:{
        name:'A2',
        address:'B2',
        obj3:{
          // And so on...
        }
       } 
    }
  }
  
  let newObj = obj;
  
// console.log(obj.obj1.obj2.name);
  
// console.log(newObj.obj1.obj2.name);
// console.log(obj.obj1.obj2.name);

//3.) Remove all the falsy values:-

let falseArr = [1,2, false, undefined, 0,7,3-3, true, undefined, 7/7, false, 5%5];

const result = [];
for(var i=0; i<falseArr.length; i++){
    if(falseArr[i]){
        result.push(falseArr[i])
    }
}
//console.log(result)

// 5.) Output of this and why :-
let arrMap = [1,2,42,4,2,4,2,5,2,6,8,4,7,43];
const newArrMap = arrMap.map(val => {
    if(val < 10){
      return val
    }
})

//console.log(newArrMap); // because map return the array of same length, or we can use filter here to filter the array


//6.) polyfill of delete duplicate values from array
Array.prototype.deleteDuplicateVal = function(){
    const newArr = [];
    const unique = {};

    for(let i = 0; i<this.length; i++){
      if(!unique[this[i]]){
            unique[this[i]] = true
            newArr.push(this[i]);
      } 
    }
    return newArr;
  }

  //console.log(arrMap.deleteDuplicate())

 //7.) --- remove Array property in loop---//

  Array.prototype.extraProp = "Kapil HAns";

  const myNewArr11 = [1,2,3,4,5,6];

  for(let v in myNewArr11){
    if(myNewArr11.hasOwnProperty(v)){
        //console.log(v);
    }
  }

//8.) example of call function and its use using function constructor
// call explicitly insert own this inside the another function to get the access of its values or you can say the functions variable reference is stay with this

function setUSerName(username){
    this.username = username;
}

function createUserName(username, email, password){
    setUSerName.call(this,username);

    this.email = email;
    this.password = password;
}

const userDetail = new createUserName("kapilHans", "kplhans@gamil.com", "pwd123");

//console.log(userDetail)

//9.) using class

class setNewUSerName{
    constructor(username){
        this.username = username
    }
}

class createNewUserName extends setNewUSerName{
    constructor(username, email, password){
        super(username); //this super keyword is use to call the parent constructor

        this.email = email;
        this.password = password;
    }
}

const getUser = new createNewUserName("maahi4hans", "maahi@gmail.com", "mkk11");
//console.log(getUser)

//10.) swap number with temporary variable 

let num1 = 10;
let num2 = 20;

let temp = num1;
num1 = num2;
num2 = temp;

//console.log({num1, num2})

//11.) swap number without temporary variable 

let a = 11;
let b = 21;

//solution 1 (using Airthmatic opertion)

// a = a+b;
// b = a-b;
// a = a-b;

// console.log({a,b})

//solution 2 (using destructuring) (to run this 1st solution should be)

[a,b] = [b,a]
//console.log({a,b})

//12.) Reverse the string :- you are a nice dude

let str = "you are a nice dude";

let strArr = str.split(" ").reverse().join(" "); //output: dude nice a are you
//console.log(strArr);

//12(A).) Reverse the string without using in built operations

function reverseString(str){
    let result = "";
    let word = "";

    for(var i = str.length-1; i>=0; i--){
        if(str[i] != " "){
            word = str[i]+word;
        } else {
            if(word != ""){
                result += (result ? " ":"")+word;
                word = ""
            }
        }
    }

    if(word != ""){
        result += (result ? " ":"")+word;
        word = ""
    }

    return result;
}

//console.log(reverseString(str));

//13.) reverse the number and also reverse it on there posiiton

let my_str =  "you are a nice dude";

let my_new_str = my_str.split(" ")
.map((val)=>val.split("").reverse().join(""))
.reverse()
.join(" ");

//console.log(my_new_str)
//same as 13 but using custom function

function stringReverseItselfAndReverse(str){
    let result="";
    let word="";

    for(var i = str.length-1; i>=0; i--){
        if(str[i] != " "){
            word = word + str[i];
        } else {
            if(word != ""){
                result += (result ? " " : "")+word;
                word = "";
            }
        }
    }
    if(word != ""){
        result += (result ? " " : "")+word;
        word = "";
    }

    return result;
}

//console.log(stringReverseItselfAndReverse("you are a nice dude"))

//14.) Guess the output

let n = 7;

    // console.log ("++n =", ++n)      //8
    // console.log("n++ =", n++)       //8
    // console.log("--n =", --n)       //8
    // console.log ("n--=", n--)       //8
    // console.log("n =", n)           //7
    // console.log("n--=", n--)        //7
    // console.log("n=", n)            //6

//15.) mirror square of the word

function mirrorSquare(str){
    let output = str+"\n";
    let reverseStr = "";

    const length = str.length;

    for(let i=length-1; i>=0; i--){
        reverseStr = reverseStr+str[i];
    }

    for(let i=1; i<length; i++){
        output += str[i]+" ".repeat(length-2)+reverseStr[i]+"\n";
    }

    output += reverseStr;
    
    return output
}

//console.log(mirrorSquare("PROGRAMMER"))

//16.) Guess the output

function test211(){
    var testA = 1;
    if(true){
      let testB = 1;
    }
    //console.log(testB); // not define
  }
  //console.log(testA); // not define
  test211();

//17.) Guess the output

  for(var k = 0; k < 5; k++){
    //console.log("before");
    setTimeout( () => {
      //console.log(k)
    },0)
    //console.log("Between");
    setTimeout( () => {
      //console.log(k + " 2nd")
    },1000)
    //console.log("after");
  }
  
//18.) Guess the output with let

  for(let i = 0; i < 5; i++){
    setTimeout( () => {
      //console.log(i)
    },0)
    setTimeout( () => {
      //console.log(i + " 2nd")
    },1000)
  }

//19.) Guess the Output
    window.firstName="Rajat 1";
    window.lastName='Srivastava 1';
    window.address='Gurgaon 1';

    const myObj = {
      firstName:"Rajat",
      lastName:'Srivastava',
      address:'Gurgaon',
      thisFun:function(){
          console.log(this.firstName + ' ' + this.lastName + ' is from ' + this.address)
      },
      thisFun1: () => {
          console.log(this.firstName + ' ' + this.lastName + ' is from ' + this.address)
      }
    }
    
    //myObj.thisFun()
    // output :- Rajat srivastva is from gurgaon
    //myObj.thisFun1()
    // output:- Rajat 1 Srivastva 1 is from gurgaon 1

//20.) Guess the Output

const obj11 = {
    a:1,
    b:2,
    sum(){
        return this.a + this.b
    }
}

const sum11 = obj11.sum;
//console.log(sum11()) // NAN
//console.log(obj11.sum()); //3

//21.) make the variables as refrence error without using let and const

function show(){
    {
       (function newShow(){
        var x = 10;
        var y = 20;
       })()
    }
    console.log(x,y)
}

//show();


//22.) count every character in the string

const myStr11 = "hare krishna hare krishna krishna krishna hare hare z";

function countStrChar(str){
    const obj = {};
    for(let val of str){
        if(obj[val]){
            obj[val] += 1
        } else {
            obj[val] = 1
        }
    }
    return obj;
}

//console.log(countStrChar(myStr11));

//23.) Guess the Output

//console.log(false == []); //true
//console.log(false == ![]); //true

//24.) find the missing number in an array of consecutive integers

const missArr = [2,3,4,6,7];

function missingInteger(arr){
    const n = arr.length+1;
    const min = Math.min(...arr);
    const max = min + n - 1;

    const expectedSum = ((min + max) * n) / 2;
    const actualSum = arr.reduce((acc, curr)=> acc+curr,0)

    return expectedSum-actualSum
}

//console.log(missingInteger(missArr));

//25.) closure with timeout function (need number display using var)

function xFunc(){
    for(var num=1; num<=5; num++){
        function close(x){
            setTimeout(() => {
                console.dir(x)
            }, x*1000);
        }
        close(num)
    }
}
//xFunc();

//26.) create an array of object and chenge value at one place

const arr13 = new Array(3).fill({x:10})
arr13[0].x = 11
//console.log(arr13)

//new Array(3).fill({ x: 10 }) creates an array of length 3, where all elements reference the same object { x: 10 }.
//Unlike primitive values (which are copied), objects in JavaScript are assigned by reference.
//This means that all three elements point to the same memory location where { x: 10 } is stored.
//arr13[0].x = 11 modifies the object at index 0, but since all elements share the same reference, it updates all elements.

const arr_13 = new Array(3).fill().map(() => ({x:10}))
arr_13[0].x = 11
//console.dir(arr_13)

//27.) guess output

function test(){
    salary = 1200;
    //console.log(salary)
}

//test()

//28.) Guess Output
function test1(){
    console.log(test1.abc)
}

//test1();

test1.abc = 400;
test1.abc = 600;

//test1(); //600
//In JavaScript, functions are first-class objects.
//This means you can add properties to functions, just like you do with regular objects.

//29.) Guess Output

let aa = {
    name: "Kapil"
}

let bb = {
    ...aa  //shallow copy but both are different if we change anything in bb it will not effect on aa value.
    // it behaves like a deep copy in this case.
}

//let bb = JSON.parse(JSON.stringify(aa)) //deep Copy

bb.name = "maahi";
//console.log(aa.name);

//30.) guess the output

function test20(record){
    if(record == {age : 28}){
        console.log("your are an adult");
    } 
    else {
        console.log("No Record")
    }
}

//test20({age:28}) //NO Record because object not equal to object

//31.) guess the output

// console.log(+true);
// console.log(!'test') // truthy value

//32.) guess the output

var a1 = {}
var b1 = {key : 'b1'}
var c1 = {key : 'c1'}

a1[b1] = 500; //"object object"
b1[c1] = 700;

//console.log(a1[c1]); //500
//console.log(a1[b1]); //500
//console.log(b1[b1]); //700
//console.log(b1[c1]); //700

//33.) make a program for output a1b2c3def

const str1 = "abcdef"
const str2 = 123;

function addAlternateChar(str1, str){
    const str2 = str.toString()
    let i =0;
    let j =0;
    let result = "";

    while(i<str1.length || j<str2.length){
        if(i<str1.length) result += str1[i++];
        if(j<str2.length) result += str2[j++];
    }

    return result;
}

//console.log(addAlternateChar(str1, str2))

//34.) guess output

//console.log(4 + "3" + 2 + 6) //4326 String

//35.) guess the output

let g =0;
for(; g<10; g++){
    //console.log(g) 
}

//36.) how  many ways we can create object in JS

//1. with simple {}
const obj21 = {
    name : "kapil",
    age: 30
}

//2. with new.Object();
const obj21_1 = new Object();
obj21_1.name = "maahi";
obj21_1.age = 40

//console.log(obj21_1)

// 3. with the help of ES6 classes

class obj21_2 {
    constructor(name, age){
        this.name = name
        this.age = age
    }
}

const student_21 = new obj21_2("kavish", 10);
//console.log(student_21)

//4. with Object.assign()

const obj21_3 = {name:"siya"}
const obj21_4 = Object.assign({},obj21_3, {age:4})

//console.log(obj21_4)

//5. using function constructor

function obj21_5(){
    this.name = "kapil"
    this.age = 35
}

const obj21_6 = new obj21_5();
//console.log(obj21_6)

//37.) react.memo example, run in react code and understand
// import React, { useState, useCallback } from "react";

// const ListItem = React.memo(({ item }) => {
//   console.log(`Rendering ${item}`);
//   return <div className="p-2 border-b">{item}</div>;
// });

// const MemoizedList = () => {
//   const [items] = useState(Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`));

//   return (
//     <div>
//       {items.map((item) => (
//         <ListItem key={item} item={item} />
//       ))}
//     </div>
//   );
// };

// export default MemoizedList;

//38.) optimized the large list with React virtualization

// import React from "react";
// import { FixedSizeList as List } from "react-window";

// const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

// const Row = ({ index, style }) => (
//   <div style={style} className="p-2 border-b">
//     {items[index]}
//   </div>
// );

// const VirtualizedList = () => (
//   <List height={400} width={300} itemSize={35} itemCount={items.length}>
//     {Row}
//   </List>
// );

// export default VirtualizedList;

//39.) find 3rd maximum number from array

function findTopThreeMax(arr) {
    if (arr.length < 3) return "Array should have at least 3 numbers";

    let minHeap = [];

    for (let num of arr) {
        if (!minHeap.includes(num)) {
            minHeap.push(num);
            minHeap.sort((a, b) => a - b); // Keep the smallest first
            if (minHeap.length > 3) minHeap.shift();
        }
    }

    return minHeap.reverse(); // Return in descending order
}

//console.log(findTopThreeMax([10, 5, 8, 12, 15, 3, 15])); // Output: [15, 12, 10]

//40.) get duplicate numbers using hash Map

function findDuplicates(arr) {
    let map = {};
    let duplicates = [];

    for (let num of arr) {
        if (map[num]) {
            if (map[num] === 1) duplicates.push(num); // Add only once
            map[num]++;
        } else {
            map[num] = 1;
        }
    }

    return duplicates;
}

//console.log(findDuplicates([1, 2, 3, 4, 5, 2, 3, 6, 7, 8, 3])); 
// Output: [2, 3]

//41.) check whether str1 can be rearrange in the given str2
//example= str1 = zkb , str2 = zbk  return Yes, else return No

function checkStringPermutation(str1, str2){
    if(str1.length != str2.length) return "No";

    //return str1.split("").sort().join("") === str2.split("").sort().join("") ? "Yes" : "No"

    const count1 = {};
    const count2 = {};

    for(let i = 0; i < str1.length; i++){
        count1[str1[i]] = (count1[str1[i]] || 0) + 1;
        count2[str2[i]] = (count2[str2[i]] || 0) + 1;
    }

    for(let key in count1){
        if(count1[key] !== count2[key]){
            return "No"
        }
    }
    return "Yes"
}

//console.log(checkStringPermutation("zkb", "zbk"))

//42.) if A =0, B=1, C = 1, D = 2, E = 3, F =5 find the value for MAN

function findCountOfChar(n) {
    let febc = { A: 0, B: 1 };

    for (let i = 2; i < n; i++) {
        let letter = String.fromCharCode(65 + i); 
        let prev1 = String.fromCharCode(65 + (i - 1));
        let prev2 = String.fromCharCode(65 + (i - 2));

        febc[letter] = febc[prev1] + febc[prev2];
    }

    return febc;
}

const alphaValues = findCountOfChar(26);
const sumChars = "MAN".split("").reduce((acc, curr)=>{
    return acc+alphaValues[curr]
},0);

//console.log(alphaValues)
//console.log(sumChars)

//43.) sort and unshort these movies on button click
// const movies = [
//     { name: "Inception", rating: 4.8 },
//     { name: "The Dark Knight", rating: 4.9 },
//     { name: "Interstellar", rating: 4.6 },
//     { name: "Forrest Gump", rating: 3.9 },
//     { name: "The Matrix", rating: 4.7 },
//     { name: "Titanic", rating: 3.9 },
//     { name: "The Godfather", rating: 4.9 },
//     { name: "Avatar", rating: 2.4 },
//     { name: "Pulp Fiction", rating: 3.2 },
//     { name: "Shawshank Redemption", rating: 4.8 },
//   ];
  
//   const Child = ({ sort }) => {
//     return movies
//       .sort((a, b) => sort ? b.rating - a.rating : a.rating - b.rating)
//       .map((item, index) => {
//         return <h4 key={index}>{item.name}</h4>;
//       });
//   };
  
//   export default Child;

//44.) How to make deep copy of object
const original11 = { a: 1, b: { c: 2 } };

// ✅ Deep Copy using `structuredClone()`
const deepCopy = structuredClone(original11);

//45.) Guess the output

const userInput = { age:0, theme:""}
const age = userInput.age || "unknown";
const theme =  userInput.theme || "light";
//console.log(age, theme);

//46.) Guess the Output

const length = 4;
const numbers = [];
for (var i = 0; i < length; i++);{
  numbers.push(i + 1);
}

//console.log(numbers) //5

for (var i = 0; i < length; i++){
  numbers.push(i + 1);
}
//console.log(numbers) // 1,2,3,4

//47.) Find longest owrd in given sentence

function findLongestWord(str) {  
    return str.split(" ").reduce((longest, current) => 
        current.length > longest.length ? current : longest, "");
}

//console.log(findLongestWord("hi this is MaahiKapil hans and Kavish is our son"));
// Output: "MaahiKapil"

//48.) Check string is palidrome or not

function checkStrPalidrome(str){
    return str.length < 0 ? false : (str === str.split("").reverse().join(""))
}

//console.log(checkStrPalidrome("madam"))

//49.)find the max count of consucative 1's in an array

function findMaxConsecutiveOnes(arr) {
    let maxCount = 0, currentCount = 0;

    for (let num of arr) {
        if (num === 1) {
            currentCount++;
            maxCount = Math.max(maxCount, currentCount);
        } else {
            currentCount = 0;
        }
    }
    
    return maxCount;
}

//console.log(findMaxConsecutiveOnes([1, 1, 0, 1, 1, 1, 0, 1, 1])); // 3
//console.log(findMaxConsecutiveOnes([1, 0, 1, 1, 0, 1])); // 2
//console.log(findMaxConsecutiveOnes([0, 0, 0, 1, 1, 1, 1])); // 4

//50.) Find the Factorial of given number

function factorial(n) {
    if (n < 0) return "Factorial not defined for negative numbers"; 

    let result = 1;
    for (let i = 2; i <= n; i++) { 
        result *= i;
    }
    return result;
}

//console.log(factorial(5)); // 120

//51.) Why do we need Redux middleware for asynchronous activities?

// By default, Redux only supports synchronous state updates. However, real-world applications often need to deal with asynchronous operations like API calls, timers, or database updates. Redux middleware like Redux Thunk or Redux Saga allows us to handle these asynchronous actions.

// Why Middleware?
// Delays and API calls: Middleware helps manage async operations like fetching data before dispatching actions.

// Better Code Structure: It separates logic from components.

// Allows Dispatching Functions: Middleware like Thunk allows actions to return functions instead of just plain objects.

//52.) Guess the Output
const numbersArr = [10, 5, 1, 20];
numbersArr.sort(); // by default sort convert the elements into the string than sort it.
//console.log(numbersArr); // [1,10,20,5]

// To Solve this we are using sort((a,b)=>a-b)

//53.) Guess the Output
const arrFor11 = [1, 2, 3];
const resultFor11 = arrFor11.forEach(num => num * 2);
//console.log(resultFor11); // Undefined  because forEach doesn't return anything

//54.) Guess The Output
(function() {
    var x = 10;
  })();
// console.log(x); unfined becuse x has a function scope

//55.) Guess the Output
//console.log(typeof null); // Object

//56.) Guess the Output
//console.log(false || 2 || true); //2  -> || (OR) returns the first truthy value (2).
//console.log(true && 0 && "Hello"); //0 -> && (AND) returns the first falsy value (0).

//57.) find second largest value in arr
var a21 = [1, 4, 100, 3.10, 15];

const findSecondLargest = (arr) => {
  let max = -Infinity;
  let secondMax = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    let num = arr[i];
    
    if (num > max) {
      secondMax = max;
      max = num;
    } else if (num > secondMax && num !== max) {
      secondMax = num;
    }
  }

  return secondMax;
};

//console.log("Second largest:", findSecondLargest(a21));

//58.) Find recurrings in an array of objects and give count

const users21= [
    { name: "Alice" },
    { name: "Bob" },
    { name: "Alice" },
    { name: "Charlie" },
    { name: "Bob" },
    { name: "Alice" },
];

const arr31 = [
    { name: "a" }, 
    { name: "b" }, 
    { name: "b" }
];


function countRecurVal(users){
    let countMap = {};
    for(let obj of users){
        const key = obj.name;
        countMap[key] = (countMap[key] || 0)+1;
    }

    return countMap;
}

//console.log(countRecurVal(users21))

//59.) Guess the Output

var employeeId = "1234abe";

(function () {
  //console.log(employeeId); 
  // undefined because it will hoisted on the top of its scope
  var employeeId = "122345";

  (function () {
    var employeeId = "abc1234";
  })();
})();

//60.) Guess the Output
(async () => {
    await Promise.resolve(
        //console.log("1st")
    );
    setTimeout(() => {
      //console.log("set time out");
    });
    await Promise.resolve(
        //console.log("3st")
    );
  })();

// 1st  3st  set time out  // becuase of microtask and macrotask queue


//61.) Group the anagram

const input = ["eat", "ate", "tea", "ant", "tan", "bat"];
function groupAnagrams(arr){
    const groups = {}

    for(let word of arr){
        const sorted = word.split("").sort().join("");

        if(groups[sorted]){
            groups[sorted].push(word)
        } else {
            groups[sorted] = [word]
        }
    }

    return Object.values(groups)
}

//console.log(groupAnagrams(input));

//62.) Remove duplicate object from both
var standardsList = [
    {"Grade": "Math K", "Domain": "Counting & Cardinality"},
    {"Grade": "Math K", "Domain": "Counting & Cardinality"},
    {"Grade": "Math K", "Domain": "Counting & Cardinality"},
    {"Grade": "Math K", "Domain": "Counting & Cardinality"},
    {"Grade": "Math K", "Domain": "Geometry"},
    {"Grade": "Math 1", "Domain": "Counting & Cardinality"},
    {"Grade": "Math 1", "Domain": "Counting & Cardinality"},
    {"Grade": "Math 1", "Domain": "Orders of Operation"},
    {"Grade": "Math 2", "Domain": "Geometry"},
    {"Grade": "Math 2", "Domain": "Geometry"}
];

function uniqueArr(arr){
  let result = {};
  let output = [];
  for(let map of arr){
    let key = `${map.Grade}-${map.Domain}`;
    if(!result[key]){
        result[key] = true;
        output.push(map);
    } 
  }
  
  //console.log(result)
  return output;
}

 //console.log(uniqueArr(standardsList))

 //63.) Last occurance of the string
 function nonRepeat(str) {
    let result = [];
  
    for (let i = 0; i < str.length; i++) {
      if (str.indexOf(str[i]) === str.lastIndexOf(str[i])) {
        result.push(str[i]);
      } 
    }
  
    return result.shift();
  }
  
  //console.log(nonRepeat("aabbcdde")); // Output: [ 'c' ]

  //-------------------  OR  -----------------------//
function nonRepeatStr(str) {
    const map = {};
    const result = [];

    // Count occurrences
    for (let char of str) {
        map[char] = (map[char] || 0) + 1;
    }

    // Collect non-repeating characters in original order

    for (let char of str) {
        if (map[char] === 1) {
            result.push(char);
        }
    }

    return result.shift();
}

//console.log(nonRepeatStr("aabbcdde")); // Output: ['c']
