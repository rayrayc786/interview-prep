//1.) Guess the Output
let ax = [1, 2, 3];
let bx = ax;
bx.push(4);
//console.log(ax); //[1,2,3,4] because array is mutable (it can change but strings are not changed)

//2.) Check String is palidrome or not

function strPalidrome(str){ 
    let newStr = str.toLowerCase().replaceAll(" ","");
    if(newStr === newStr.split("").reverse().join("")){
        return "Yes"
    } else {
        return "No"
    }
}
//console.log(strPalidrome("A man a plan a canal Panama"))

//3.) Guess the Output
// for (var i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 1000);
// }

// after 1 sec 3times 3 //becuase of var it display 3

// for (let i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 1000);
// }

// after 1 sec 0,1,2  //becuase its let, first last item display and than add it

//4.) Guess the Output
let obj22 = {
    name: "Kapil",
    getName: function() {
      return this.name;
    }
  };
  
  let getName22 = obj22.getName; // undefined because obj22 loose their context here
  let getName23 = obj22.getName.bind(obj22); //kapil and with bind we are creating its context

  //console.log(getName22());
  //console.log(getName23());

  //5.) removeDuplicates ([1, 2, 3, 2, 3, 4, 2, 1, 5, 6, 7, 5, 1, 5]);

  function removeDuplicates22(arr){
    let map = {}
    let result = []
    let output = []

    for(let num of arr){
        if(map[num]){
            if(map[num] == 1) result.push(num);
            map[num]++;
        } else {
            map[num] = 1;
            output.push(num);
        }
    }
    //console.log(output) // remove duplicates in this
    return result; // get duplicates value in this
  }

  //console.log(removeDuplicates22([1, 2, 3, 3, 2, 4, 2, 1, 5, 6, 7, 5, 1, 5]))

  //6.) Guess the Output

    //console.log(typeof null); //its JS error it gives object in result either null is a primitive datatype 
    //console.log(null instanceof Object); // because null is primitive datatype it is not instance of object so output is false

//7.) Guess the Output

//console.log([1, 2, 3] + [4, 5, 6]); // because we are using + in between arrays So it converted arrays into string first "1,2,3" + "4,5,6" So the output is [1,2,34,5,6]

//8.) Guess the output

//console.log(...[1, 2, 3], ...[4, 5, 6]); // 1 2 3 4 5 6
//console.log([1,2,3].concat([4,5,6])); // [1,2,3,4,5,6]

//9.) Write a function fizzBuzz(n) that prints numbers from 1 to n.

function fizzBuzz(n){
    let obj = {}
    for(let i = 1; i<n; i++){
        if(i % 3 == 0 && i % 5 == 0){
            obj[i] = "FizzBuzz"
        }else if(i % 3 == 0){
            obj[i] = "Fizz"
        } else if(i % 5 == 0){
            obj[i] = "BUzz"
        } else {
            obj[i] = i;
        }
    }
    return obj;
}
//console.log(fizzBuzz(20))

//10.) Guess the Output

let x22 = 10;
(function() {
  //console.log(x22); // can not  use let before intialization
  let x22 = 20;
})();

//11.) Guess the Output
const arr22 = [10, 20, 30];
arr22[10] = 100;
//console.log(arr22.length); // 11 because JS insert 3-9 is undefined

//12.) findMax([4, 2, 9, 1, 7]); find the maximum number in an array

function findMax(arr){
    const max = arr.reduce((acc, curr)=>{
        return acc > curr ? acc : curr;
    }, 0)
    return max;
}
//console.log(findMax([4,3,9,1,17,11,2,,5]))

//------------------ OR ------------------------//

function findMax2(arr){
    let max = arr[0];
    for(let i = 0; i<arr.length; i++){
        if(arr[i] > max) max = arr[i]
    }
    return max;
}
//console.log(findMax2([4,3,9,1,17,11,2,21,20,5]))

//13.) Guess the Output

let az= 1;
let bz = az++;
let cz = ++az;

//console.log(az, bz, cz); // 3, 1, 3 Great 

//14.) Guess the Output
const obj14 = {
    value: 100,
    inner: {
      value: 200,
      getValue: function () {
        return this.value;
      }
    }
  };
  
  //console.log(obj14.inner.getValue()); // 200
  const getVal = obj14.inner.getValue;
  //console.log(getVal()); // undefined  because this is not aaplicable here
  
//15.) reverseWords("Kapil is coding hard");

function reverseWords(str){
    return str.split(" ").map((word)=>word.split("").reverse().join("")).join(" ");
}
//console.log(reverseWords("Kapil is coding hard"));

//---------- OR (Without using inbuilt Functions) -------------//

function reverseWords2(str){
    let word = "";
    let output = "";
    let length  = str.length;

    for(let i = 0; i<length; i++){
        if(str[i] != " "){
            word = str[i]+word;
        } else {
            if(word != ""){
                output += (output ? " " : "")+word;
                word = ""
            }
        }
    }

    if(word != ""){
        output += (output ? " " : "")+word;
        word = ""
    }

    return output
}
//console.log(reverseWords2("Kapil is coding hard"));

//16.) Guess the Output

let person = {
    name: "Kapil",
    greet() {
      return `Hello, ${this.name}`;
    }
  };
  
  let greet = person.greet;
    // Always bind this when extracting methods:
    // let greet = person.greet.bind(person); // Hello, Kapil

//console.log(greet());           // Hello, 
//console.log(person.greet());    // Hello, Kapil

    
//17.) Check Strings are Anagram or not

function isAnagram(str1, str2){
    return str1.split("").sort().join("") === str2.split("").sort().join("") ? true : false
}

//console.log(isAnagram("listen", "silent")); // true
//console.log(isAnagram("hello", "world"));   // false

//18.) Guess the Output

let a14 = [1, 2, 3];
let b14 = [1, 2, 3];

//console.log(a14 == b14);  // false because of different memory reference
//console.log(a14 === b14); // false because of different memory reference either type is same
  
//19.) Guess the output
const arr15 = [10, 20, 30];
arr15.length = 5;

// console.log(arr15);            // [10, 20, 30, "", ""] => These are not undefined, they’re empty, i.e., no value assigned.

// console.log(arr15[3]);         // undefined
// console.log(arr15[4]);         // undefined

//20.) flattenArray([1, [2, 3], [4, 5], 6]);

function flattenArray(arr){
    if(!Array.isArray(arr)){
        throw new Error("Please provide an array");
    }

    let result = [];
    const length = arr.length;

    for(let i = 0; i<length; i++){
        if(Array.isArray(arr[i])){
            result = result.concat(flattenArray(arr[i]))
        } else {
            result.push(arr[i])
        }
    }

    return result;
}
//console.log(flattenArray([1, [2, 3], [4, 5], 6]))

//21.) Guess the Output

let x15 = 1;

function test15() {
  console.log(x15); // reference error can not get let before intialization
  let x15 = 2;
}

//console.log(x15) //1
//test15();

//22.) Guess the Output
const a16 = {};
const b16 = { key: 'b16' };
const c16 = { key: 'c16' };

a16[b16] = 123;
a16[c16] = 456;

//keys will convert the simple string formate becuase object doesn't have the key object so it will convert into string
//a16["[object Object]"] = 123;
//a16["[object Object]"] = 456; overwrite the previous one

//console.log(a16[b16]); //Output is 456

//23.) Write a function groupBy that groups an array of objects by a key.

const people = [
    { name: "Kapil", age: 30 },
    { name: "Amit", age: 25 },
    { name: "Ravi", age: 30 }
  ];

function groupBy(arr, key) {
   return arr.reduce((acc, obj)=>{
        let groupKey = obj[key];
        if(!acc[groupKey]){
            acc[groupKey] = []  //create empty array
        }

        acc[groupKey].push(obj); //push obj into array
        return acc;
   },{})
}
  
//console.log(groupBy(people, 'age')); 
// Output:
//   {
//     25: [{ name: "Amit", age: 25 }],
//     30: [{ name: "Kapil", age: 30 }, { name: "Ravi", age: 30 }]
//   }

//24.) Guess the Output Tricky CLosure

function makeCounter() {
    let count = 0;
  
    return function() {
      return count++;
    };
  }
  
  const counter1 = makeCounter();
  const counter2 = makeCounter();
  
  //console.log(counter1()); // 0     first print than add
  //console.log(counter1()); // 1     first print than add
  //console.log(counter2()); // 0     its separate counter first print than add

//25.) Guess the Output

const obj17 = {
    name: 'Kapil',
    age: 30
  };
  
  delete obj17.age;
  //console.log(obj17.age); // undefined
  delete obj17.age;
  //console.log(obj17.age); // undefined

//26.) Guess the Output

//console.log(typeof []);        // object
//console.log(typeof {});        // object
//console.log(Array.isArray([])); // true

//27.) Remove Duplicates From An Array

function removeDuplicates3(arr){
    let map = {}
    let result = []

    for(let i = 0; i < arr.length; i++){
        if(!map[arr[i]]){
            map[arr[i]] = true
            result.push(arr[i])
        }
    }

    return result;
}

//console.log(removeDuplicates3([1, 2, 2, 2, 3, 4, 4, 4, 5]));

//28.) Guess the Output (Promise + setTimeout Combo)

function promiseTimeout(){
    console.log("Start");

    setTimeout(() => {
      console.log("Timeout");
    }, 0);

    Promise.resolve().then(() => {
      console.log("Promise");
    });

    console.log("End");
}

//promiseTimeout() //start End Promise TImeout

//29.) chunkArray([1, 2, 3, 4, 5], 2);
//Real-world use: 
//pagination - want to show 10 products per page on a website
//lazy loading - When you're loading data in parts (infinite scroll), you load one chunk at a time.
//batch processing - Sending emails to users in groups of 100.
//Processing large files or datasets in smaller parts to avoid memory issues.

function chunkArray(arr, size){
    let result = [];
    
    for(let i = 0;  i < arr.length; i+=size){
        result.push(arr.slice(i, i+size));
    }

    return result;
}

//console.log(chunkArray([1, 2, 3, 4, 5], 2))

//30.) Guess the Output (Hoisting Confusion)

var a22b =78;
function test18() {
	
    console.log(a22b);
    a22b = 10;
	console.log(a22b,'abcbc')
	
}
test18(); 
console.log(a22b,'abcbc')


//31.) Always handle Promises with .catch() or try-catch in async/await.
//Never leave a promise unhandled.
//Unhandled rejections can crash your app in production!

// ✅ Good
// fetchData()
//   .then(data => console.log(data))
//   .catch(err => console.error(err));

// ✅ With async/await
// try {
//   const data = await fetchData();
//   console.log(data);
// } catch (err) {
//   console.error(err);
// }

//32.) Guess The Output

async function test19() {
    console.log("1");
    await console.log("2");
    console.log("3");
  }
  
  //test19();
  //console.log("4");

  //Output:- 1 2 4 3
  //test19() is called → enters the async function.
  //console.log("1") → prints 1
  //await console.log("2"):
  //console.log("2") is not asynchronous, so it prints immediately.
  //But because it's awaited, JavaScript pauses the function execution and puts the remaining code (console.log("3")) in the microtask queue.
  //Control goes back to the main thread → console.log("4") runs and prints 4.Once the microtasks are executed (after current call stack is empty), console.log("3") runs and prints 3.

//33.) countVowels("Kapil Hans"); // Output: 3

  function countVowels(str){
    let result = []
    const length = str.length;

    for(let val of str){
        const vowels = ['a','e','i','o','u'];
        if(vowels.includes(val.toLowerCase())){
            result.push(val)
        }
    }

    return result.length
  }

  //console.log(countVowels("Kapil Hans"));

//34.) Guess the Output
  function foo19() {
    if (true) {
      var a19 = 5;
    }
    console.log(a19);
  }
  //foo19(); //5 because var has global scope inside the function
  
//35.) Guess the Output
  function outer() {
    let count = 0;
    return function inner() {
      count++;
      console.log(count);
    };
  }
  
  //const fn = outer();
  //fn(); //1
  //fn(); //2
  //fn(); //3

//36.) Debounce Function Implementation

  function debounce21(func, delay){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(()=>func.apply(this, args), delay)
    }
  }

    //const log = debounce21(() => console.log("Debounced!"), 1000);
    //log(); log(); log(); // Only one "Debounced!" after 1 sec

//37.) Guess the output
const obj20 = {};
const a20 = { key: "a20" };
const b20 = { key: "b20" };

obj20[a20] = 123;
obj20[b20] = 456;

//console.log(obj20[a20]); 

//38.) Guess the Output (Deep V/s Shallow copy)
const obj1 = {
    name: "Kapil",
    skills: {
      primary: "JS"
    }
  };
  
  const obj2 = Object.assign({}, obj1); //shallow copy
  obj2.skills.primary = "React"; // we can change the object after copy it, it will create the obj with same refrence
  
  //console.log(obj1.skills.primary); // React

//39.) Guess the Output (this, call, bind)

  const user22 = {
    name: "Kapil",
    greet() {
      return `Hello, ${this.name}`;
    }
  };
  
  const greetFunc = user22.greet;
  //console.log(greetFunc());  // Hello, (undefined — 'this' lost)
  //console.log(greetFunc.call(user22));      // Hello Kapil
  //console.log(greetFunc.bind(user22)());    // Hello Kapil

//40.) Clone Object Deeply

  const original22 = {
    name: "Kapil",
    skills: {
      front: "React",
      back: "Node"
    }
  };
  
  const cloneDeep = (obj) => {
    //return JSON.parse(JSON.stringify(obj))

    if (obj === null || typeof obj !== 'object') return obj;
    let copy = Array.isArray(obj) ? [] : {};

    for (let key in obj) {
        copy[key] = cloneDeep(obj[key]);
    }
    return copy;
  };
  
  const copy22 = cloneDeep(original22);
  copy22.skills.front = "Angular";
  
  //console.log(original22.skills.front); // Should still be "React"

//41.) Guess the Output

//console.log(aa1); //undefined
var aa1 = 10;

//console.log(bb1); // ref error can't access bb1 before intialization
let bb1 = 20;

//42.) Guess the Output

//sayHello(); // Hello Bhai!

function sayHello() {
  console.log("Hello Bhai!");
}

//sayHi(); // undefined sayHi is not a function

var sayHi = function () {
  console.log("Hi Bhai!");
};

//43.) Guess the Output

let x23 = 10;

if (true) {
  let x23 = 20;
  {
    let x23 = 30;
    //console.log(x23); // 30
  }
  //console.log(x23); // 20
}

//console.log(x23); // 10

//44.) Guess the Output
function outer() {
    let count = 0;
    return function inner() {
      return ++count;
    };
  }
  
  const inc = outer();
  //console.log(inc()); // 1
  //console.log(inc()); // 2
  //console.log(inc()); // 3

//45.) Currying = breaking down a function into a series of functions each taking one argument.

function sum25(a) {
    return function (b) {
      return function (c) {
        return a + b + c;
      };
    };
  }
  
  //console.log(sum25(2)(3)(4)); // 9

    //---------------------- OR ---------------------------// 
    //for infinity currying

    //const sum27 = a => b => b ? sum(a+b) : a;

    function sum27(a){
        return function(b){
            if(b){
                return sum27(a+b)
            }
            return a;
        }
    }

    //console.log(sum27(2)(3)(4)(5)()); 

//46.) Debouncing

function debounce(func, delay) {
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(() => func.apply(this, args), delay);
    }
  }
  
  const log = () => console.log("API Call at", new Date().toLocaleTimeString());
  
  const debouncedLog = debounce(log, 1000);
  
  //debouncedLog();
  //debouncedLog();
  //debouncedLog();
  
  // Only one log after 1 second from last call

//47.) Debounce Real world Example
//Clears previous timer on every call.
//Runs only once after user stops firing events.

  function debounce11(func, delay){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(()=> func.apply(this, args), delay)
    }
  }

  function searchAPI(event) {
    console.log("Searching for:", event.target.value);
  }

  let debounced11Log = debounce11(searchAPI, 1000);

//   const addInput = document.getElementById("searchBox");
//   addInput.addEventListener("input", debounced11Log);

//48.) Throttle //Executes once, then ignores calls until limit expires.

function throttle(func, limit) {
    let lastCall = 0;

    return function(...args){
        let now = Date.now();
        if(now-lastCall >= limit){
            lastCall = now;
            func.apply(this, args);
        }
    }
  }
  
const logThrottle = () => console.log("Throttled API at", new Date().toLocaleTimeString());

//const throttledLog = throttle(logThrottle, 10000);

//setInterval(throttledLog, 500);

// Should log only once in 2 seconds, even though called every 500ms

//49.) Guess The Output

const obj28 = { name: "Bhai" };
const obj29 = { name: "Bhai" };

Object.freeze(obj28);
Object.seal(obj29);

obj28.name = "Hero";
obj29.name = "Hero";

//console.log(obj28); // Bhai
//console.log(obj29); // Hero

//Freeze karne ke baad:
// Properties ko change nahi kar sakta ❌
// Naye properties add nahi kar sakta ❌
// Properties delete bhi nahi kar sakta ❌
// Immutable ban gaya object.

//Seal karne ke baad:
//Naye properties add nahi kar sakta ❌
//Properties delete nahi kar sakta ❌
//Lekin existing property ka value change kar sakta hai! ✅

//50.) JS Falsy Values Are

//false, 0, "" (empty string), null, undefined, NaN

//51.) 1. Singleton Pattern

    //Use: Ek hi object instance hona chahiye.
    //Example: App settings, database connection.
    let instance;
    function createInstance(){
        if(!instance){
            instance = {name: "only one"}
        }
        return instance;
    }

    //2. Factory Pattern

    //we are using this to create the object on the basis of type
    //Example: UI components (Button, Card).

    function factoryObject(type){
        if(type === "primary") return {color:"blue"}
        if(type === "secondry") return {color:"red"}
    }

    //3. Observer Pattern // observe to change

    //Use: Ek object change ho toh sabko update karna.
    //Example: Event listeners, Redux subscriptions.

    class Subject{
        constructor(){
            this.observers = []
        }

        subscribe(fn){
            this.observers.push(fn)
        }

        notify(data){
            this.observers.forEach(fn=>fn(data))
        }
    }

    const news = new Subject();
    //news.subscribe((data)=>console.log("data"));
    //news.notify("THis is notifiaction");

    //4.)  Module Pattern
    //Use: Code ko group karna + hide karna (Encapsulation).
    //Example: Counter, Auth module.

    const Counter = (function(){
        let count = 0;
        return {increment: () => ++count}
    })()
    //console.log(Counter.increment())

//52.) Guess the Ouput

const obj30 = {
    name: "Kapil",
    regularFn: function () {
      console.log("Regular:", this.name);
    },
    arrowFn: () => {
      console.log("Arrow:", this.name);
    },
  };
  
  //obj30.regularFn();  // Regular Kapil
  //obj30.arrowFn();    // Arrow 

//53.) Call, apply and Bind method

function welcome(greeting, punctuation) {
    console.log(greeting + ", " + this.name + punctuation);
}

const user30 = { name: "Kapil" };

//welcome.call(user30, "Hello", "!");     // Hello. Kapil !
//welcome.apply(user30, ["Hi", "."]);     // Hi, Kapil .

const bindFn = welcome.bind(user30, "Hey"); 
//bindFn("?"); //hey, Kapil ? 

//54.) Make a function createCounter which keeps its value private:

function createCounter30() {
    let count = 0;
    return{
        increment: function(){
           return ++count;
        },
        decrement: function(){
            return --count;
        }
    }
  }

  let counter30 = createCounter30();

  //console.log(counter30.increment()) //1
  //console.log(counter30.increment()) //2
  //console.log(counter30.decrement()) //1

//55.) Guess the Output and how we can fix with same variable var

for(var i =0; i<3; i++){
    //setTimeout(()=>console.log(i),2000)  // after 2 sec 3 3 3
}

//------------ Fix like this with closure -------------------//

for(var i =0; i<3; i++){
    (function(j){
        //setTimeout(()=>console.log(j),2000) // after 2 sec 0 1 2
    })(i);   
}

//56.) One more example of closure for data securing
//secret is only accessible inside closure, so it's safe from external tampering.

function secretHolder(secret){
    return{
        getSecret: function(){
            return secret;
        },
        setSecret: function(newSecret){
            secret = newSecret;
        }
    }
}

const holder = secretHolder("kapilHans");
// console.log(holder.getSecret())
// holder.setSecret("maahiKapil")
// console.log(holder.getSecret())

//57.) Guess the Output
var x1 = 1;
function test1() {
  console.log(x1);
  var x1 = 2;
}
//test1(); // undefined

//58.) Guess the output

[ax,bx,...cx] = [1,2]
//console.log(cx)// []

//59.) Guess the Output
const person21 = {
  name: "Kapil",
  getDetails() {
    return {
      name: "Inner",
      getName: function () {
        return this.name;
      },
    };
  },
};

//console.log(person21.getDetails().getName()); //inner

//60.) Real-World Closure – Private Variable

function checkBalance(initialBalance){
  let balance =  initialBalance;
  return{
    deposit: (amount) => balance += amount,
    withdrawl: (amount) => balance -= amount,
    balanceCheck: () => balance
  }
}


//const myAccount = checkBalance(1000);
//console.log(myAccount.balanceCheck()); // 1000
//myAccount.deposit(500);
//console.log(myAccount.balanceCheck()); // 1500


