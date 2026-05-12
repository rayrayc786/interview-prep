// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler

console.log("Try programiz.pro");
const size = 9;
let name='Programmer';

for (let i = 0; i <= size; i++) {
    let row = '';
    for (let j = 0; j <= size; j++) {
        
        if(i==0 || i==size){
            row += name.charAt(j);
        }else if (j === 0 || j === size ) {
            if(j==size){
                row += name.charAt(j);
            }else{
            row += name.charAt(i);
                
            }
        }

        else {
            row += ' ';
        }
    }
    console.log(row);
}





// ********
// *      *
// *      *
// *      *
// *      *
// *      *
// *      *
// ********