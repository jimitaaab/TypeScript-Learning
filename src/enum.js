"use strict";
//enum
//set of fixed string lateral ek jaigai rakhe
var userRoles;
(function (userRoles) {
    userRoles["Admin"] = "admin";
    userRoles["Editor"] = "editor";
    userRoles["Guest"] = "guest";
})(userRoles || (userRoles = {}));
const canedit = (role) => {
    if (role === userRoles.Admin || role === userRoles.Editor) {
        return "you can edit";
    }
    else {
        return "you can not edit";
    }
};
const result = canedit(userRoles.Admin);
console.log(result);
