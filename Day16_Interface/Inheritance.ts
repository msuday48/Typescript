// ================================
// SINGLE INHERITANCE
// ================================

class Animal
{
    eat()
    {
        console.log("Animal is eating...");
    }
}

// Dog inherits Animal
// Single Inheritance
class Dog extends Animal
{
    bark()
    {
        console.log("Dog is barking...");
    }
}

// ================================
// MULTILEVEL INHERITANCE
// ================================

// Puppy inherits Dog
// Animal -> Dog -> Puppy
class Puppy extends Dog
{
    weep()
    {
        console.log("Puppy is weeping...");
    }
}

// ================================
// HIERARCHICAL INHERITANCE
// ================================

// Cat also inherits Animal
// Animal -> Dog
// Animal -> Cat

class Cat extends Animal
{
    meow()
    {
        console.log("Cat is meowing...");
    }
}

// ================================
// MULTIPLE INHERITANCE
// (Using Interfaces)
// ================================

interface Flyable
{
    fly(): void;
}

interface Swimmable
{
    swim(): void;
}

// Duck implements two interfaces
// Multiple Inheritance through interfaces

class Duck implements Flyable, Swimmable
{
    fly()
    {
        console.log("Duck is flying...");
    }

    swim()
    {
        console.log("Duck is swimming...");
    }
}

// ================================
// HYBRID INHERITANCE
// Combination of
// Hierarchical + Multilevel
// ================================

console.log("===== SINGLE INHERITANCE =====");

let dog = new Dog();

dog.eat();    // Parent method
dog.bark();   // Child method

console.log("\n===== MULTILEVEL INHERITANCE =====");

let puppy = new Puppy();

puppy.eat();    // Animal
puppy.bark();   // Dog
puppy.weep();   // Puppy

console.log("\n===== HIERARCHICAL INHERITANCE =====");

let cat = new Cat();

cat.eat();    // Animal
cat.meow();   // Cat

console.log("\n===== MULTIPLE INHERITANCE =====");

let duck = new Duck();

duck.fly();
duck.swim();

console.log("\n===== HYBRID INHERITANCE =====");

// Hybrid = Hierarchical + Multilevel
// Animal -> Dog -> Puppy
// Animal -> Cat

puppy.eat();
puppy.bark();
puppy.weep();

cat.eat();
cat.meow();