// Can a Javascript object holds a function as a property? Explain with an example.

const person = {
  name: "manoj",
  age: 30,
  greet: function (){
    console.log("Hello I am " + this.name)
  }
};

console.log(person.greet())