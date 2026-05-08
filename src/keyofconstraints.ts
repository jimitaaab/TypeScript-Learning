

type richvehicle = {
    car: string;
    bike: string;
    cng: string;
};

type myvehicle1 = "car" | "bike" | "cng";

type myvehicle2 = keyof richvehicle; 

const user : user= {
    name: "Jawadul",
    age: 22,
    role:{
         duty: "admin"
    }
}
 
// const userNAME = user["name"];
// const userAGE = user["age"];
// const userROLE = user["role"];

// console.log(userNAME, userAGE, userROLE);
type user={
    name: string;
    age: number;
    role:{
         duty: "admin"
    }
}

const getmyprperty = <X>(obj: X, key: keyof X)=>{ 
    return obj[key];
}

const product = {
    name: "laptop",
    price: 1000,
    brand: "dell"
}

// const result = getmyprperty(user, "name");
// console.log(result);

const result2 = getmyprperty(product, "brand");
console.log(result2);