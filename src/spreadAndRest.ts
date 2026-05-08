//spread opertaor => array spread kore de, object spread kore de

const friends = ["Rafi","Mejbah"];

const collegeFriends = ["Tanjim","Sadman"];

const UniFriends =["Jobir","Sefat"];


friends.push(...collegeFriends,...UniFriends);
console.log(friends);


const user = {
    name: "Mitab",
    phone: "01800000000",
};

const otherinfo = {
    address : "CTG",
    age: 24
}

const userEverything = {...user, ...otherinfo};
console.log(userEverything);


//Rest Operator => onk gula object ke ekta array te ni ashe

const sendInvite =(...friends: string[]) =>{
    friends.forEach(friend => console.log(`Hi ${friend}, Please come to my party`));

}

sendInvite("Rafi", "Mejbah", "Tanjim", "Sadman", "Jobir", "Sefat");


