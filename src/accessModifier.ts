class BankAccount
{
    private balance: number;//PRIVATE only parent class e thakbe... child class e thakte hoile  PROTECTED
    readonly id: number;
    public name: String;
    constructor(balance: number,id: number,name: String){
        this.balance = balance;;
        this.id = id;
        this.name  = name;
    }
    addBalance(newbalance:number){
        this.balance = newbalance + this.balance
    }
}

const newAccountBalance = new BankAccount(1000,1,"Mezba")

newAccountBalance.addBalance(1000)
newAccountBalance.addBalance(1000)
newAccountBalance.addBalance(1000)
newAccountBalance.addBalance(1000)
console.log(newAccountBalance)