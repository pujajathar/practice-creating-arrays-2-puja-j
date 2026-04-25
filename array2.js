
//Task 1
let greetings = Array(7);
let newGreetings = greetings.fill("Hello");
console.log(newGreetings);

//Update the Array
let updateArray = newGreetings.fill("Hi", 2, 5);
console.log(updateArray);

//Populate the Array with a for Loop
let numbers = Array(5);
for(i=0; i<numbers.length; i++)
{
    numbers[i]= i*10;
}
console.log(numbers);