//ekta type er value onno type er value er upor depend kore, tahole seta ke conditional type bole. Conditional type er syntax holo: T extends U ? X : Y. Ekhane T, U, X, Y sob type hote pare. Jodi T, U er subtype hoy, tahole X return hobe, na hole Y return hobe.

type richpeoplevehicle = {
    bike: string;
    car: string;
    jet: string;
}

type checkvehicle<T>= T extends keyof richpeoplevehicle? true: false;   

type hasbike = checkvehicle<"bike">; // true

