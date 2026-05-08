//nullable types

const getuser = (input : string | null)=>{
    if(input === null){
        console.log("No user found");
    }
    else{
        console.log(`User found: ${input}`);
    }
};

getuser("Jawadul");
getuser(null);

//unknown type

const discountCal = (input: unknown) => {
    if(typeof input === "number"){
        const discount = input * 0.1;
        console.log(discount);
    }
    else if(typeof input === "string"){
        const [amount] = input.split(" ");
        const discount = Number(amount) * 0.1;
        console.log(discount);
    }
    else{
        console.log("Invalid input for discount calculation");
    }

}

discountCal(100);
discountCal("200 taka");
discountCal(null);

///void type

const throwError = (msg : string) : never => {
throw new Error(msg);
}
throwError("This is an error message");