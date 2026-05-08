// class Person{
//     getSlep(){
//         console.log("I am normal, sleep for 8 hours")
//     }
// }

// class Child extends Person{
//     getSlep(){
//         console.log("I am first child, sleep for 12 Hours")
//     }
// }


// class MiddleChild extends Person{
//     getSlep(){
//         console.log("I am middle child, sleep for 10 hours")
//         }
// }

// const getSleepHours = (para:Person) => {
//     para.getSlep();
// }


// const num1 = new Person();
// const num2 = new Child();
// const num3 = new MiddleChild();


// getSleepHours(num1);
// getSleepHours(num2);
// getSleepHours(num3)


class Shape{
    getArea():number{
        return 0;
    }
}

class Circle extends Shape{
    radius : number
    constructor(radius:number){
        super();
        this.radius = radius
    }
    getArea():number{
        return Math.PI*this.radius*this.radius
    }
}

class Rectangle extends Shape{
    height : number;
    width : number
    constructor(height:number,width:number){
        super();
        this.height = height;
        this.width = width;
    }
    getArea():number{
        return this.height*this.width;
    }
}

const getArea = (para:Shape) =>{
    console.log(para.getArea());
}

const area1 = new Shape();
const area2 = new Circle(10);
const area3 = new Rectangle(20,30);


getArea(area1);
getArea(area2);
getArea(area3)