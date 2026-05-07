# Topic-4: The Magic of OOP! Explore how Inheritance, Polymorphism, Abstruction & Encapsulation helps manage projects.

## Introduction
OOP stands for Object Oriented Programming, it is a combination of **4 concepts**
1. Inheritance
2. Polymorphism
3. Abstraction
4. Encapsulation

Through these four concepts we can do things like - share variable/functions, reduce repeating stuffs, keep the code clean, maintain secuity & integrity, remove complexity & so on.

## The Magic OF OOP
### Inheritance

inheritance allows you to share variables & methods from parent component to child components.So, we **don't have to repeat** the same code multiple times. Its helps to remove repeating code & maintain a clean readable code
```
class Parent {
    name: string;
    age: number;

    constructor(name:string){
        this.name = name;
    }

    getName(){
        console.log(`My name is ${this.name}`);
    }
}

class Student extends Parent { }
const student1 = new Student('Rafi')
student1.getName()
```
Here, we have not included or mentioned any variable or methods for class `Student` but it still includes & can access methods & variables of his parent class `Parent`. 


### Polymorphism
Polymorphism helps by making the **method dynamic** for each subclasses. Its like the method acts differently based on the class.
```
class Animal {
    makeSound() : void
}

class Dog extends Animal{
    makeSound(){
        console.log('Dog is barking!')
    }
}

class Cat extends Animal{
    makeSound(){
        console.log('Cat is barking!')
    }
}

```
Here class `Dog` & class `Cat` is using a method from his parent class `Animal` but the method is **behaving different** based on the subclass.

### Abstraction
Abstraction helps us by just knowing what the method can do instead of how the method is doing this. Its like, we don't know how the method is working & what is happenning but we can still use the method easily. 
```
abstract class MediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}

class RafiPlayer extends MediaPlayer {
  play() {
    console.log(`Playing music...`);
  }
  pause(): void {
    console.log("Music is paused !");
  }
  stop(): void {
    console.log("Music is stopped !");
  }
}

```
Here, we only knew class `MediaPlay` has this methods init. We don't know how it is working but we can still use it & it will work in our system. This helps for developers to remove unnecessary load of understanding thousand lines, can still use the feature.

### Encapsulation
Encapsulation helps to **secure**  variables/methods in a class. So, that sensitive informations are not easily accessed or modified, maintaining secuity of the code. 
```
class BankAccount {
    protected accId : string;
    private balance : number;


    get getBalance(){
        return this.balance;
    }
}
```
`protected` Access modifier only allows us to access it within that class & subclasses. 
`private` access modifier only allow us to access it within the class it is declared. 
by these access modifier, we can ensure our sentive informations are not easily accessable & modified

## Conclution
**Inheritance:** allow sub classed to use variables/methods from parent class


**Polymorphism:** helps methods act dynamically based on the subclass


**Abstraction:** let use features without knowing how it is working


**Encapsulation:** secures sentitive data from accessing or modifying.
