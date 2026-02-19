let car = {
    company: "TATA",
    model: "Nexon",
    year: 2025,
    start: function (){
        return `${this.company} is a very reliable brand`;
    },
};

console.log(car.start())