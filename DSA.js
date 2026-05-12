// Day 1 - Problem: Two Sum (Easy)

const nums = [12,7,11,2,15]  // target-9 as sum of 2 indexes. Find those indices

function findTwoSum(arr, target){
    let map={};
    for(let i=0; i<arr.length; i++){
        let result = target-arr[i];
        if(map.hasOwnProperty(result)){
            return[map[result],i]
        }
        map[arr[i]] = i
    }
    return []
}

//console.log(findTwoSum(nums, 9));

//Day 2 - Problem: Valid Parentheses (Easy–Medium)

function isValidParentheses(str){
    const stack = [];
    let map = {
        ')':'(',
        ']':'[',
        '}':'{'
    }

    for(let char of str){
        if(['(','{','['].includes(char)){
            stack.push(char);
        } else {
            if(stack.pop() !== map[char]){
                return false;
            }
        }
    }

    return stack.length === 0;
}

//console.log(isValidParentheses("()[]{}")); // true
//console.log(isValidParentheses("([)]"));   // false
//console.log(isValidParentheses("[()]"));   // true
