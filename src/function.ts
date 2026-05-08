//function
//arrow function,normal function

function add(n1,n2) : number{
    return n1+n2;
}

const addArrow = (n1: number, n2:number) : number => n1+n2;

add(2,'3');
addArrow(2,3)

//object => function => method
const user = {
    name:"Mitab",
    Balance:1000,
    addBalance(value : number){
        return this.Balance + value;
        // const newBalance = this.Balance + value;
        // return newBalance;
    }
}

user.addBalance(5000);

const arr : number[] = [1,2,3];

const sqrarr = arr.map((elm : number) : number => elm*elm ); 