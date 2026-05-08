// ? : ternary operator : decision Making
// ?? : nullish coalescing operator
// ?: optional chaining operator


// Ternary Operator
const biyerjnnoEliogible = (age: number) =>{
    const result = age >=21 ? "Eligible" : "Not Eligible";
    console.log(result);
};

biyerjnnoEliogible(20);
biyerjnnoEliogible(22);

// Nullish Coalescing Operator
//null or undefined er khetre kaaj kore

const userTheme = "DarkTheme";

const selectedTheme = userTheme ?? "lightTheme";
console.log(selectedTheme);

// Optional Chaining Operator
//crash na korte help kore