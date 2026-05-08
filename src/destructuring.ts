// // object destructuring
// //array destructuring


const person = {
    id : 77,
    name : {
        first: "Jawadul",
        middle : "Islam",
        last : "Mitab"
    },
    age : 24,
    gender : "male"
}

// const nickname = person.name.last;//not effective
// console.log(nickname);

const {name : {last : mylastname}} = person//name alias
 console.log(mylastname);


// //array destructuring

// const friends = [ "Tanjim","Rafi","Atish"];
// const [,cousin] = friends;
// console.log(cousin);

type CartItem = {
    name: string;
    price: number;
    quantity?: number
};

const cartItem = {
    name: "jobir",
    price: 100,
    quantity: 10
};

const calculateTotalWdestucture = ({price,quantity=1}=cartItem)=>{
    const result1 = price*quantity;
    return result1;
}


console.log(calculateTotalWdestucture());

const calculateTotal = (price : number, quantity : number) =>{

    const result2 = price*quantity;
    return result2;
}
console.log(calculateTotal(100,10));