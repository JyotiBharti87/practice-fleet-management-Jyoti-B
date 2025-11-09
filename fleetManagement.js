class Vehicle {

    constructor(type, make, model, year, milage = 10){
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.milage = milage;
}
//Method to update mileage when vehicle is driven
  drive(distance){
    this.milage += distance;
 }
   getDeatails(){
     return `${this.type},  ${this.make},  ${this.model},  ${this.year},  ${this.milage}`;
   }
}

//creating vehicle Object
let car = new Vehicle("sedan", "toyota", "camry", 2014, 30);

let truck = new Vehicle("Truck", "Ford", "Mator", 2012, 30 );

let Bike = new Vehicle ("Bike", "H.davidson" , "tata" , 2011 );

console.log(car.getDeatails());
console.log(truck.getDeatails());
console.log(Bike.getDeatails());
