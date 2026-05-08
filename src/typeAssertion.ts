let anything :any;

anything = 'Jawad';

// (anything as number). caredfull thakte hbe as lekhar somoi 

const kgtogmcovertor = (input : number | string ) : number | string| undefined => {
    if(typeof input === "number"){
        return input*1000;
    }
    else if(typeof input === "string"){
        const [value] = input.split(" ");
        return Number(value)*1000 + " Grams";
    }
}

const result1 = kgtogmcovertor(2) as number;
console.log(result1);
const result2 = kgtogmcovertor("2 KG") as string;
console.log(result2);