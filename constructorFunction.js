//here constructor is created and parameter is passed in it
function Car(type, year){
    this.type = type;
    this.year = year;
}

//after creation of the constructor object is being created 
// new keyword is very necessarry in this 
let myCar = new Car("Suv", 2017)
console.log(myCar);


function Person (name , age){
    this.name= name;
    this.age = age;

}

let Per1 =  new Person ("Pranav", 22);
console.log(Per1);

let Per2 = new Person ("Akash", 23);
console.log(Per2);

function Tea(type){
    this.type = type;
    this.describe = function(){
        return `This is a cup of ${this.type}`
    }
}

let lemonTea = new Tea("Lemon Tea");
console.log(lemonTea);
console.log(lemonTea.describe());

function Drinks
