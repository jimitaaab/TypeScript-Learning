//PRIVATE use kora kei ENCAPSULATION bole

class BankAccount
{
    readonly id: number;
    public name: String;
    private balance: number;//PRIVATE only parent class e access thakbe... child class e access thakte hoile  PROTECTED use kora lagbe

    constructor(balance: number,id: number,name: String){
        this.balance = balance;;
        this.id = id;
        this.name  = name;
    }
    private addBalance(newbalance:number){
        this.balance = newbalance + this.balance
    }
}

const newAccountBalance = new BankAccount(1000,1,"Mezba")


console.log(newAccountBalance)