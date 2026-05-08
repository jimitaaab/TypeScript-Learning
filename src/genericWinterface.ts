interface developer<T> {
    name: string;
    salary: number;
    device:{
        brand: string;
        price: number;
    }
    smartwatch: T
}

interface  goribsmartwatch{
    heartrate: number;
    stopwatch: boolean;
};

interface boroloxsmartwatch{
    heartrate: number;
    stopwatch: boolean;
    gps: boolean;
    AIfeatures: Boolean;
}

const poordevloper: developer<goribsmartwatch> = {
    name: "Jawadul",
    salary: 1000,
    device: {
        brand: "Poco",
        price: 1000
    },
    smartwatch: {
        heartrate: 72,
        stopwatch: true
    }
}

const richdevloper: developer<boroloxsmartwatch> = {
    name: "Mitab",
    salary: 100000,
    device: {   
        brand: "Apple",
        price: 2000
    },  
    smartwatch: {
        heartrate: 80,
        stopwatch: true,
        gps: true,
        AIfeatures: true
    }   
}