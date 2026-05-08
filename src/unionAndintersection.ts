// //union

// type userRole = "admin" | "guest" | "user";

// const getDashboard =(role: userRole) =>{
//     if(role=="admin"){
//         return "Admin dashboard";
//     }
//     else if(role=="guest"){
//         return "Guest dashboard";
//     }
//     else{
//         return "User dashboard";
//     }
// };

// getDashboard("admin"); // Admin dashboard


// //intersection

// type employee = {
//     id : number;
//     name: string;
//     phoneNo: string
// };

// type manager = {
//     designation : string;
//     teammember: number
// };

// type managementEmployee = employee & manager;

// const emp1: managementEmployee = {
//     id: 1,
//     name: "Neymar",
//     phoneNo: "0190000000",
//     designation: "Project Manager",
//     teammember: 5
// };

// console.log(emp1);

type Person = { name: string; age: number };
type JobDetails = { role: string; salary: number };

type Employee = Person & JobDetails;

const em : Employee={
    name:"Mitab",
    age:23,
    role:"admin",
    salary:10000
}

const getProfile = (x:Employee):string => {
    return `"Name : "${x.name} "Role :" ${x.role}`;
}

const result = getProfile(em);

console.log(result)