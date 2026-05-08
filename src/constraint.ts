//ocnstraint means strict rules deya 
//extend diye must properties gula select kore dite hbe

type mustinfo = {
    id: number;
    name: string;
};

const addstudenttocourse =<T extends mustinfo>(studentinfo : T) =>
{
    return{
        course:"next level web development",
        ...studentinfo
    };
}

const student1={
    name:"Jawadul",
    age: 22,
    id: 1
}

const student2={
    name:"Mitab",
    age: 25,
    id: 2,
    role: "admin"
}

const student3={
    //name:"Atish", 
    id: 3,
    role: "user"
}
const result1 = addstudenttocourse(student1);
const result2 = addstudenttocourse(student2);
// const result3 = addstudenttocourse(student3);
console.log(result1);
console.log(result2);
// console.log(result3);