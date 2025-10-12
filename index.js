const user ={
    name: "Habiba",
    address: {city:"Lahore"}
};
console.log("City:",user.address?.city);
console.log("Email:",user.profile?.email);


const username = null;
const displayName =username ??"Guest";
console.log("User:",displayName);

const student ={ 
    id :101,
    name: "Habiba",
    course :"CS"
};
const {name, course }= student;
console.log("Name:",name);
console.log("course:",course);



// Spread example
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log("Spread:", arr2);
// Rest example
function sum(...nums) {
return nums.reduce((a, b) => a + b);
}
console.log("Sum:", sum(1, 2, 3, 4));



async function makeTea() {
  console.log("1. Pani garam kar raha hoon...");
  // Wait karo 2 seconds tak jaise pani garam ho raha ho
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log("2. Chai patti daal di...");
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log("3. Doodh daal raha hoon...");
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log("4. Chai ready ho gayi! ☕");
}
makeTea();






function counter() {
let count = 0;
return function() {
count++;
console.log("Count;", count);
};
}
const add = counter();
add();
add();
add();