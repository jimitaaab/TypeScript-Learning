type user = {
    name : {
        first: string,
        last: string
    };
    age : number,
    gender: "male" | "female",
    address :{
        city : string,
        country : string
    }
};

const user1 : user = {
    name :{
        first : "Jawadul",
        last : "Islam"
    },
    age : 23,
    gender : "male",
    address : {
        city : "Ctg",
        country : "Bangladesh"
    }
};

const user2 : user = {
    name :{
        first : "Tanjim",
        last : "Tazwar"
    },
    age : 24,
    gender : "male",
    address : {
        city : "Cumilla",
        country : "Bangladesh"
    }
};

// console.log(user1);
// console.log(user2); 

//function with type alias

type addFunc = (num1 : number, num2 : number) => number;

const add : addFunc = (num1, num2) => num1 + num2;


