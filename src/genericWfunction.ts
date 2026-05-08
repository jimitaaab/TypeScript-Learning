//generric function

// const stringTOarray = (value: string)=> 
//     [value];

// const numberTOarray = (value: number)=>
//     [value];


// const objectTOarray = (value: {id:number; name:string})=>{
//         return [value]; 
// };

const createArraywithgeneric = <T>(value: T )=>{
    return [value];
}

const arrstring = createArraywithgeneric("hello");
const arrnumber = createArraywithgeneric(123);
const arrobject = createArraywithgeneric({id: 1, name: "Jawadul"});

//tuple

const creatArrayWtuple = (para1:string, para2:number)=>[];

const creatarrayWtupleWgeneric = <X,Y>(para1:X, para2:Y)=>
    [para1, para2];


const arrtuple = creatarrayWtupleWgeneric("hello", 123);
const arrtuple2 = creatarrayWtupleWgeneric({id: 1, name: "Jawadul"},{id:2,name:"Mitab"});

console.log(arrtuple2)