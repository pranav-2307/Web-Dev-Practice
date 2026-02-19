class Vehicle{
    constructor (make, model){
        this.make = make
        this.model = model
    }

    start(){
        return `${this.make} is a japanese brand`;
    };
    
}

class Car extends Vehicle{
    drive (){
        return `${this.make} now this is inheritance`;
    }
}

let myCar = new Car ("toyota" , "camry")
console.log(myCar.start);
console.log(myCar.drive());
