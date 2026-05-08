 type user ={
    id: number;
 };

 type role = {
    role : "admin" | "user";
 };

 //interface array , object , function egula te kaaj kore

interface iuser  {
    id: number;
    name: string;
}


 type userwithrole = user & role;

 interface iuserwithrole extends iuser {role : "admin" | "user"};

 const user1 : userwithrole = {
    id: 1,
   // name: "Jawadul", properties exist kore na
    role: "admin"
 };

 const user2 : iuser = {
    id: 1,
    name: "Jawadul",
    //role: "admin"  properties exist kore na
 };

 const user3 : iuserwithrole = {
    id: 1,
    name: "Jawadul",
    role: "admin"
 };