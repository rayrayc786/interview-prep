//1.) Map polyfill

Array.prototype.myMap = function(callback){
    const result = [];
    for(var i=0; i<this.length; i++){
        result.push(callback(this[i], i, this));
    }

    return result;
}

const arr = [1,2,3,4,5,6];
const myFunc = (val) => val*3

//----------------- OR -------------------//

Array.prototype.my13Map = function(callback, thisContext){
    if(!Array.isArray(this)){
        throw new Error("Please provide an array");
    }

    const length = this.length;
    let result = [];

    for(let i=0; i<length; i++){
        result.push(callback.call(thisContext, this[i], i, this));
    }

    return result;
}

const obj13 = {
    multiplier: 2,
    multiply(arr) {
        return arr.my13Map(function(val) {
            return val * this.multiplier; // `this` is now referring to `obj`
        }, this); // Pass `this` as `thisContext`
    }
};

//console.log(obj13.multiply([1, 2, 3])); 

console.log(arr.myMap(myFunc));

//2.) filter polyfill

Array.prototype.myFilter = function(callback){
    const result = [];
    for(var i=0; i<this.length; i++){
        if(callback(this[i])){
            result.push(this[i])
        }
    }
    return result;
}

const arr1 = [1,2,3,4,7,8,9,11,23,44];
const myFilterFunc = (val) => val % 2 === 0

//console.log(arr1.myFilter(myFilterFunc))

// 3.) reduce polyfill

Array.prototype.myReduce = function(callback, initialvalue=null){
    let accumulator = initialvalue;
    for(var i=0; i<this.length; i++){
        accumulator = callback(accumulator, this[i], i, this)
    }

    return accumulator;
}

const arr2 = [1,2,3,4,5,6,7,8]
const myReduceFunc = (pre, curr) => pre+curr

//console.log(arr2.myReduce(myReduceFunc));

//4.) forEach polyfill

Array.prototype.myForEach = function(callback){
    for(let i=0; i<this.length; i++){
        callback(this[i], i, this)
    }
}

const arrFor = [1,2,3,4,5,6,7];
const myFuncArrFor = (val) => //console.log(val*2);

arrFor.myForEach(myFuncArrFor);

//5.) higher level custom foreach code

Array.prototype.customForEach = function(callback, thiscontext){
    //console.log(callback, thiscontext)
    if(typeof callback != "function"){
        throw new Error("This is not a function")
    }

    const length = this.length;

    for(var i=0; i<length; i++){
        if(this.hasOwnProperty(i)){
            callback.call(thiscontext, this[i], i, this)
        }
    }
}

const arrCustomFor = [1,2,3,4,5,6,7];
const myCustomFuncArrFor = function(val) {
    //console.log(this.prefix + val * 2); 
};
const myobj = { prefix: "Result: " };

arrCustomFor.customForEach(myCustomFuncArrFor, myobj);


//START leet code 
//6.) 2667


const createHelloWorld = () => {
    return function(...args){
        //console.log(args)
        return "hello world!";
    }
}

const output = createHelloWorld();
//console.log(output({}, 42, null))

//7.) 2620

const counter = (n) => {
    return () => n++
}
const val = counter(10);
const newVal = counter(20);

//console.log(val(),val(),val(),val(),val())
//console.log(newVal(),newVal(),newVal())

//8.) 2704

const expect = (val) => {
    return new Object({
        toBe: (val2) => {
            if(val === val2){
                return true;
            } else {
                throw new Error("not equal")
            }
        },
        notToBe: (val3) => {
            if(val !== val3){
                return true;
            } else {
                throw new Error("Equal")
            }
        }
    })
}

//const test = expect(10).toBe(10);
//console.log(test)

//const test2 = expect(10).notToBe(10);
//console.log(test2)

//9.) 2665

const createCounter = (init) => {
    let val = init;
    return {
        increment: () => ++val,
        decrement: () => --val,
        reset: () => {
            val = init
            return val
        }
    }
}

const newCounter = createCounter(5);
// console.log(newCounter.increment());
// console.log(newCounter.reset());
// console.log(newCounter.decrement());

//10.) call, bind and apply function

const student= { 
    firstname: "Kapil",
    lastname: "hans",
    fullName: function(){
        console.log(this.firstname+" "+this.lastname);
    }
}

const student2 = {
    firstname: "Sachin",
    lastname: "Tendulkar"
}

//there is the concept of Borrowing the function, for this we are using the call function.
//student.fullName.call(student2)

//---------------- OR --------------------//

const newStudent= { 
    firstname: "Kapil",
    lastname: "hans",
}

const fullName = function(homeTown, state){
    console.log(this.firstname+" "+this.lastname+" From "+homeTown+" at "+state);
}

const newStudent2 = {
    firstname: "Sachin",
    lastname: "Tendulkar"
}

//fullName.call(newStudent,"Haryana");
//fullName.call(newStudent2, "Mumbai");

//11.) apply Method (only difference between call and apply method is to pass the argument) in this we are passing the arguments inside an array

//fullName.apply(newStudent, ["Punjab","Mohali"]);

//12.) bind Method (difference between call and bind method is that, we can not directly call the bind mehtod as we use call method) we are going to bind that method and returns the copy of the function. so we can call later of that function to get the value.

//const printName = fullName.bind(newStudent2, "delhi", "akshardham");
//console.log(printName)

//13.) polyfill of Bind Function

let bindName = {
    firstname: "kapil",
    lastname: "hans"
}

let bindPrintName = function(homeTown, test){
    console.log(this.firstname+" "+this.lastname+" : "+homeTown+ " "+test)
}

const printMyName = bindPrintName.bind(bindName, "Ambala");
//printMyName("testttttt");

// Start Polyfill of bind

Function.prototype.myBind = function(...args){
    let func = this;
    return function(...args2){
        const params = args.slice(1);
        func.apply(args[0],[...params, ...args2])
    }
}

const newMyName = bindPrintName.myBind(bindName, "Maahi HAns")
//newMyName("test");

//14.) Currying (with 2 methods bind and closures)

//this is with bind method 

const multiply = function(x,y){
    //console.log(x*y)
}

const multiplyBy2 = multiply.bind(this, 2);
multiplyBy2(6)

//this is with closure

function outerFun(x){
    return function innerFun(y){
        console.log(x*y)
    }
}

//outerFun(5)(10) //this is currying

//15.) Debouncing

let timer;
let iVal = 0;

function getData() {
    clearTimeout(timer); 
    timer = setTimeout(() => {
        console.log("test " + iVal);
        iVal++;
    }, 300);
}

function getBlur() {
    clearTimeout(timer);
    console.log("Interval cleared!");
}

//16.) Async and Defer Attributes

//during loading webpage
//-----------------normal script tag------------------------//

//in this first the html is parsing and if there is any script tag in between html parsing, it will stop the html parsing and start fetching the script from network and executing it. and after this script is fully executed it will start the html parsing again. 

//-----------------script tag with Async--------------------//

//its same as normal script tag but in this first html is parsing and if there is any script tag in between html parsing, than, that script is also fetching parrallely and executing it and after this script is fully executed it will start the html parsing again. 

//------------------script tag with defer-------------------//

//in this first html start parsing and continue till end also if there is any script tag is comes in between  then its also fetching it from the network. *but this script is executed only after all the html is parsing.

//17.) Events Bubbling and Capturing (also known as trickling)

// document.querySelector("#grandparent")
//     .addEventListener("click",()=>{
//         console.log("grandParent")
//     }, false) // Bubbling and true is for capturing

// document.querySelector("#parent")
//     .addEventListener("click",(e)=>{
//         //e.stopPropagation (stop the propagation on this point)
//         console.log("parent")
//     }, false) // Bubbling and true is for capturing

// document.querySelector("#child")
//     .addEventListener("click",()=>{
//         console.log("child")
//     }, false) // Bubbling and true is for capturing

//    | 
//    |
// here is the useCapture is defined and its the boolean value, either true or false.
// if its true means browser will perform the event capturing(means Grand parent -> Parent -> child)
// if its false means brawser will perform the event Bubbling(meanse child -> parent -> Grand Parent)

//18.) Event Delegation

//Event Delegation is a pattern in JavaScript where you attach a single event listener to a parent element instead of adding listeners to multiple child elements.
//This improves performance, especially when dealing with dynamically added elements.

{/* <ul id="parentList">
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul> */}

// document.getElementById("parentList").addEventListener("click", function(event) {
//     if (event.target.tagName === "LI") {  
//         console.log("Clicked on:", event.target.textContent);
//     }
// });

//Benefits of Event delegation (1) less memory usage as we add the event lisner to parent id (2) less code written (3) dom maipulation (when elements adding dynamatically no need to add event lisner to every element we just give it to the parent element)

//19.) sum()()()......(n)

let sum = function(a){
    return function(b){
        if(b){
            return sum(a+b);
        }
        return a;
    }
}

// or

let sum1 = a => b => b ? sum (a+b) : a  //using Recurrsion in this

//console.log(sum(1)(2)(3)(4)())
//console.log(sum1(1)(2)(3)(4)())

//Your function sum is an example of currying, specifically infinite currying, where it keeps returning a function until no argument is passed.

//20.) Prototype and prototypal inheritence

//inside the JS prototypal inheritence is different than the classical Inheritence
//Every JavaScript object has an internal property called [[Prototype]] (or __proto__). This acts as a reference to another object, from which it can inherit properties and methods.
//in JavaScript, functions, arrays, objects, and even primitive wrappers (like String and Number) have prototypes.

//Prototypal Inheritance allows objects to inherit properties and methods from another object. Instead of copying properties, JavaScript objects use prototype chaining to access methods from their prototype.

// Constructor Function
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// Adding a method to Person's prototype
Person.prototype.greet = function() {
    console.log(`Hello, my name is ${this.name}`);
};

// Creating an instance of Person
const person1 = new Person("Alice", 25);

// Using inherited method
////person1.greet(); // Output: Hello, my name is Alice

// Checking prototype chain
////console.log(person1.__proto__ === Person.prototype); // true

// JS first looks in the object itself.
// If not found, it checks the prototype (__proto__).
// If still not found, it continues up the chain until reaching Object.prototype, which is the base object.

//21.) recurrsion in Object

let user = {
    name: "kapil",
    fullName: "kapil Hans",
    addcity:{
        personal:{
            city: "ambala",
            area: "defence colony"
        },
        office:{
            city: "mohali",
            area: {
                landmark:"it tower",
                plotNumber: "1234"
            }
        }
    }
}

function flatObjectAddUndescore(obj, prefix=""){
    if(typeof obj !== "object" || obj == null){
        throw new Error("Please provide object")
    }

    const result = {};
    for (let key in obj){
        if (obj.hasOwnProperty(key)) {
            let newKey = prefix ? `${prefix}_${key}` : key;
            if(typeof obj[key] === "object"){
                    Object.assign(result,flatObjectAddUndescore(obj[key], newKey))
            } else {
                    result[newKey] = obj[key];
            }
        }
    }
    return result;
}
//console.log(flatObjectAddUndescore(user))

//22.) Debouncing and Throttlings
//Throttling is a technique used in JavaScript to limit the execution of a function to a fixed interval, even if the event occurs multiple times. It ensures that the function is executed at most once per specified time interval.

//Dbouncing -> in this function is call if the difference between 2 keys is >300ms

//throttling -> in this function is call if the difference between to functions in 300ms {means function call after a certain interval of time}

//23.) find prime numbers from an array or given n numbers

const number = //prompt("Enter the number");

function getPrimeNumber(num){
    if(num < 2)  return false
    console.log(Math.sqrt(num))
    for(let i=2; i<= Math.sqrt(num); i++){
        if (num % i === 0) return false; 
    }
    return true;
}

const result_prime = [];
for(let num = 0; num<= number; num++){
    const primeNum = getPrimeNumber(num);
    if(primeNum){
        result_prime.push(num);
    }
}

//console.log(result_prime);

//24.) Strings
// str.length : get length of current string
// str[0] : get the value on partcular index
// template literals example: `hello this is ${name}`
// escape characters (don\'t talk) (hello \n this is kapil)
// str.toUpperCase()
// str.toLowerCase()
// str.trim()
// inside javascript original string never be changed.
// str.slice(start, end?) ending value is nonInclusive
// str1.concat(str2)
// str.replace(searchVal, newVal)
// str.charAt(idx)

//25.) convert array into object

const arr12 = ['apple', 'banana', 'cherry'];
const obj12 = arr12.reduce((acc, item, index) => {
    acc[index] = item;
    return acc;
}, {});

//console.log(obj12); 

//26.) convert object into an Array

const obj_2 = { x: 10, y: 20, z: 30 };
const arr_2 = [];

for (let key in obj_2) {
    arr_2.push([key, obj_2[key]]);
}

//console.log(arr_2);

//27.) Arrays

//push - add item at last
//pop - remove item from last
//toString - convert array into string
//concat - join multiple array
//unshift - add to start
//shift - remove from start
//array.splice(startIdx, delCount, replace)
//splice - array.splice(10, 1) keep 10 and remove 1 after 10; OR 
//slice - arr.slice(startIdx, endIdx) //last item is non-inclusive


//28.) what should be the output

function Foo(){
    this.bar = 10
}

Foo.prototype.bar = 42;

var foo = new Foo();
//console.log("1:", foo.bar); //10 because own instance has first priority than prototype

delete foo.bar; // delete instance
//console.log("2:", foo.bar); //42 (now instance deleted so console prototype)

//29.) Guess output

const x =[1,2,3];
x[-1] = -1;
//console.log(x);
//console.log(x[x.indexOf(10000)]); //-1 because indexOf(10000) is not found in array, so it will return -1 and we have value with -1 key.

//30.) Guess Output

var t = 99;
t = "kapil";
//console.log(t); // "kapil"

//31.) Guess Output

let index1 = 1;  // Global variable

function test() {
    let index2 = 2; // Function-scoped variable

    if (index2 > index1) {
        let index3 = 3; // Block-scoped variable
        index3++; // Increments index3 to 4, but it's not used outside this block
    }

    while (index1 < index2) {
        let index4 = 4; // Block-scoped variable
        index1++;  // Modifies global `index1`
    }

    console.log(index1); // ✅ 2 (Global `index1` modified in while loop)
    console.log(index2); // ✅ 2 (Function-scoped `index2` accessible inside `test`)

    console.log(index3); // ❌ ReferenceError (Block-scoped inside `if`)
    console.log(index4); // ❌ ReferenceError (Block-scoped inside `while`)
}

//test();

//32.) Guess Output (TypeScript Code)

class NewClass{
    //readonly myReadonlyProperty = 1;

    newMethod(){
        console.log(this.myReadonlyProperty);
    }
}

new NewClass().myReadonlyProperty = 5; // error. because in typescript we can not reassign a value if its read only

//33.) Guess the Output

function helloTest(test){
    console.log(test)
}

//console.log("hi " + helloTest('john')); // john and hi undefined (function is not return any value)

//34.) Guess the Output

class TuringQueue{
    data = [];
    push = (item) => this.data.push(item);
    pop = () => this.data.shift();
}

const turingQueue = new TuringQueue();

turingQueue.push(0);
turingQueue.push('1');

//console.log(turingQueue) // 0 '1'

//turingQueue.pop();
//console.log(turingQueue) // '1'

//35.) Guess the output

const objtest = {
    a:10,
    b:20,
    sum(){
        return this.a + this.b
    }
}

const newSum = objtest.sum();
//console.log(newSum)

//36.) Guess the output

let newX = 5;
//console.log((newX *= 3, newX += 2, newX--)) //15, 17, 17

//37.) example of callback hell

function getData(dataid, getNextdata){
    setTimeout(() => {
        console.log("dataid:- ",dataid)
        if(getNextdata){
            getNextdata()
        }
    }, 1000);
}

//with callback
// getData(1, ()=> {
//     getData(2, () => {
//         getData(3, () => {
//             getData(4, () => {
//                 getData(5)                  //pyramid of doom and 
//             })                              //Inversion of control
//         })
//     })
// })



//38.) example of Promise

function asyncData(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("its resolved")
            //reject("its rejected")
        }, 2000);
    })
}

// asyncData().then((res)=>{
//     console.log(res)
// }).catch((error)=>{
//     console.log('error',error)
// })

//39.) promise chaning

function asyncFunc1(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("its resolved")
            //reject("its rejected")
        }, 4000);
    })
}

function asyncFunc2(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("its resolved")
            //reject("its rejected")
        }, 4000);
    })
}

// let p1 = asyncFunc1();
// console.log("fteching data 1........")
// p1.then((res)=>{
//     console.log("fteching data 2........")
//     let p2 = asyncFunc2();
//     p2.then((res)=>{})
// }).catch((error)=>{
//     console.log('error',error)
// })

//----------------- OR -------------------//

//console.log("fteching data 1........")
//asyncFunc1().then((res)=>{
    //console.log("fteching data 2........")
    //asyncFunc2().then((res)=>{
        //console.log("fteching data 3........")
    //})
//})

//40.) callback example same with promise chaining

function getDataPromise(dataid){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            console.log("data is fetching...... "+dataid)
            resolve("success");
        }, 2000);
    })
}

//with callback
// getDataPromise(1).then((res)=> {
//     return getDataPromise(2);
// }).then(()=>{
//     return getDataPromise(3);
// }).then((res)=>{
//     console.log(res);
// })

//41.) callback example same with Async Await

function getDataAsync(dataid){
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            console.log("data is fetching...... "+dataid)
            resolve("success");
            //reject("rejected");
        }, 2000);
    })
}

async function getNewData(){
    await getDataAsync(1)
    await getDataAsync(2)
    await getDataAsync(3)
    await getDataAsync(4)
}

//getNewData()

//42.) Higher Order function example

const radius = [3,1,2,4];

const area = function(val){
    return Math.PI * val * val
}

const circumference = function(val){
    return 2 * (Math.PI) * val
}

const calculateVal = function(radius, logic){
    const output = [];
    for(let i=0; i< radius.length; i++){
        output.push(logic(radius[i]))
    }
    return output;
}

//console.log(calculateVal(radius, area))
//console.log(calculateVal(radius, circumference))

//43.) find palidrome number //121 //10

const isPalidrome = function(x){
    return x < 0 ? false : (x === +x.toString().split("").reverse().join(""))
}

//console.log(isPalidrome(101))

//44.) Fabionic Series [0,1,1,2,3,5,8,13]

const fbc = function(n){
    const result = [0,1];
    for(let i=2; i<=n; i++){
        result.push(result[i-1] + result[i-2])
    }
    return result;
}

//console.log(fbc(7))

//----------------- OR -----------------------//
//using recursion

const fbcRecArray = function(n, result = [0, 1]) {
    if (result.length > n) return result.slice(0, n + 1); 

    result.push(result[result.length - 1] + result[result.length - 2]); 
    return fbcRecArray(n, result); 
};

//console.log(fbcRecArray(7))

//---------------- OR -----------------------//
// return nth element

const fbcEle = function(n){
    if(n <= 1) return n;

    return(fbcEle(n-1) + fbcEle(n-2));
}

//console.log(fbcEle(7))

//.45) Promises API
//promise.all([p1.p2,p3]) //when all settelled gives the array if any one is rejected gives error

//promise.allsetteled([p1,p2,p3]) // gives array of results when all setteled, either one of then is rejected or not [val1, err2, val3]

//promise.race() gives result of those promise which is settelled first (either it is resolve or reject)

//promise.any() gives the value of those promise who's promise is setteled as resolve first. also if all the promisese is rejected than it will return the array of all aggregate error [err1, err2, err3]

//46.) Implement a function to debounce an input field in JavaScript.
function debounce(func, delay) {
    let timer;
    return function(...args) {
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    };
}

//47.) how do you utilize js event handling to improve user intractions in web applications

// 1.Event Listeners (addEventListener) – Attach events dynamically to elements for better control.
// 2. Event Delegation – Use event bubbling to handle multiple elements efficiently.
// 3. Prevent Default Behavior (event.preventDefault()) – Stop unwanted actions like form submission.
// 4. Throttle & Debounce – Optimize performance for events like scrolling or typing.
// 5. Custom Events – Create and dispatch events for better modularity.

//48.) memory leakage in js

// to Prevent memory leakage in JS
// ✅ Avoid unnecessary global variables.
// ✅ Remove event listeners when no longer needed.
// ✅ DOM Elements Not Properly Removed
// ✅ Use clearInterval and clearTimeout.
// ✅ Closures can retain references to outer scope variables, preventing memory cleanup.
//Fix: Nullify references when no longer needed.

//49.) Guess the Ouput

// console.log("A"-1) //NAN
// console.log("Kpail"+"100") //kapil100
// console.log("2"+2+"2") //222
// console.log("2"+2-"2") //20
// console.log("2"-2-"2") //-2 
//console.log(true + "abc") // trueabc
//console.log(false + "abc") //falseabc
//console.log(NaN == NaN) //false
//console.log(NaN === NaN) //false
// console.log("A"-"B"+"2") //NaN2

// in JS we can not use NaN = NaN its always be false. if you want to chaeck NaN it is
//console.log(isNaN(NaN)) // true
//console.log(isNaN(123)) // false


//50.) guess the output
const original = {a:1, b: {c:2}}
const copy = {...original}
copy.b.c = 3;
//console.log(original.b.c); // 3
//because copy is the shallow copy of original. so a is primitive DT and b is nested object do non priitive DT. so inside copy its save by its reference. so when we change the value in copy its also changed in original that is why output is 3

//51.) longest palidrome substring

function longestPalindromicSubstring(s) {
    let maxLength = 0;
    let start = 0;

    for (let i = 0; i < s.length; i++) {
        expandAroundCenter(s, i, i);     // Odd-length palindrome
        expandAroundCenter(s, i, i + 1); // Even-length palindrome
    }

    function expandAroundCenter(s, left, right) {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            if (right - left + 1 > maxLength) {
                maxLength = right - left + 1;
                start = left;
            }
            left--;
            right++;
        }
    }

    return s.substring(start, start + maxLength);
}

//console.log(longestPalindromicSubstring("abacabadabacaba")); 
// Output: "abacabadabacaba"

//52.) Guess Output
[5,6,7,8].forEach((elm) => {
    setTimeout(() => {
        //console.log(elm)
    }, 3000);
}); // after 3s 5,6,7,8

//53.) when a==2 && a==3 both are equal

var a22 = new Number(2);
if(a22 == 2 && a22 == 3){
    //console.log("test pass") // not equal in this case
}
//------------- OR -------------//
var ai = 2;
function checkValEqual(){
    return ai++
}

if(checkValEqual() == 2 && checkValEqual() == 3){
    //console.log("test pass") // this worked for me
}

//54.) Guess the output

const arr415 = [0,1,false,2,"",3];
const result415 = arr415.filter(Boolean);
//console.log(result415) //[1,2,3]

//Reason
//filter(Boolean) ka matlab hota hai: array ke har element ko Boolean conversion ke through pass karo, aur sirf truthy values rakh lo.

//JavaScript mein falsy values hoti hain: (0,false,"" (empty string),null,undefined,NaN
//Toh filter(Boolean) ye sab hata deta hai. we are using this for clean the array

//55.) Guess the Output

let newList = [1].push(2);
//console.log(newList) // this will return the length of arr
//console.log(newList.push(3)) //typeError, in back its like => (2.push[3])

//56.) Find Longest prefix in array

var arrPrefix = ["geekfast", "geeksLat", "geeknow", "geeksmost"];

function findPrefix(arr) {
    const length = arr.length;
    let result = arr[0];
  
    for (let i = 0; i < length; i++) {
      while (arr[i].indexOf(result) !== 0) {
        result = result.slice(0, -1);
        if (!result) return "";
      }
    }
  
    return result;
  }
  
  //console.log(findPrefix(arrPrefix)); //geek
  
