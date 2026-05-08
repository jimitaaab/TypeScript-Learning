


// enum userRoles{
//     Admin = "admin",
//     Editor = "editor",
//     Guest = "guest" 
// }

const UserRoles = {
    Admin: "admin",
    Editor: "editor",
    Guest: "guest"
}as const;

/**
    readOnly Admin: "admin",
    readOnly Editor: "editor",
    readOnly Guest: "guest" 
 */



const canedit = (role: (typeof UserRoles)[keyof typeof UserRoles ])=>{
    if(role === UserRoles.Admin || role === UserRoles.Editor){
        return "you can edit";
    }
    else{
        return "you can not edit";
    }
}

const result = canedit(UserRoles.Admin);
console.log(result);