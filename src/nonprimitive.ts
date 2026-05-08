// array, object

let bazarlist:string[] =['eggs','milk'];

//bazaralist.push(1,2);//possible na as array type string sudhu string add kora jabe

let mixArray:(string | number)[] = ['eggs',2,'milk',3];
mixArray.push(1,2,'bread');//possible karon array type holo string or number

let couple:[string , string] = ['husband','wife']//fixed element number and type


//reference type :object
// const user:{
//     FirstName: string;
//     middleName?: string; //? mane holo  optional property
//     lastName: string;
//     IsMarried: boolean;
//     Country: "Bangladesh";//literal type
// } = {
//     FirstName: "Jawadul",
//     middleName: "Islam",
//     lastName: "Mitlab",
//     IsMarried: true,
//     Country: "Bangladesh",
// }

// user.lastName = "Mitab";
// user.IsMarried = false;

// console.log(user);

const user:{
    FirstName: string;
    middleName?: string; //? mane holo  optional property
    lastName: string;
    IsMarried: boolean;
    readonly Country: string;//access modifier readonly mane holo ei property te value assign kora jabe but poroborti te change kora jabe na
} = {
    FirstName: "Jawadul",
    middleName: "Islam",
    lastName: "Mitlab",
    IsMarried: true,
    Country: "Bangladesh",
}

user.lastName = "Mitab";
user.IsMarried = false;

console.log(user);