//enum

//set of fixed string lateral ek jaigai rakhe

enum userRoles{
    Admin = "admin",
    Editor = "editor",
    Guest = "guest" 
}

const canedit = (role: userRoles)=>{
    if(role === userRoles.Admin || role === userRoles.Editor){
        return "you can edit";
    }
    else{
        return "you can not edit";
    }
}

const result = canedit(userRoles.Admin);
console.log(result);