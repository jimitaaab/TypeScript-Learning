class Teacher {
     name: string;
     id: number;
    constructor( name: string,id : number ){
      this.name = name;
      this.id = id
    }
     TInfo() {
            console.log(`The id of teacher ${this.name}  is ${this.id}.`)
    }
 }

// const info =  new Teacher("Jobir",10);
// info.TInfo();

class Student extends Teacher{

      result: number
      constructor(name:string,id:number,result:number){
         super(name,id);
         this.result=result    
        }
        SInfo(){
          const value = `the result of the ${this.name} whos id is ${this.id} is ${this.result}`;
         return value
        }
}

const sinfo = new Student("Jobir",5,4.00);
console.log(sinfo.SInfo());