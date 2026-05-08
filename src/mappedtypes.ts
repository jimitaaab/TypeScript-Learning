  const arrayofNUmbers = [1,2,3,4,5];

  const arrayofStrings = ["1","2","3","4","5"];

const arraofstringsusingmapp : string[] =
arrayofNUmbers.map((number)=> number.toString());


type Areanum =
{
    height: number;
    width: number;
}

// type AreaString =
// {
//     height: string;
//     width: string;
//}


type AreaString<T> = {
    [key in keyof T]: T[key];
}

const area1 : AreaString<{height: string;width:string}> = {
    height: '10',
    width: '20' 

}