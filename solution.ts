// ---- Problem 1 ------

const filterEvenNumbers = (input : number[]) : number[] => {
    const result = input.filter((num) => num % 2 === 0 )
    return result
}

// --- Problem 2 -----
const reverseString = (input : string) : string => {

    const len : number = input.length;
    let result : string = ''
    for(let i = len - 1; i >= 0; i-- ){
        result += input[i]
    }
    return result;
}


//---- Problem 3 -----

type StringOrNumber = string | number;
const checkType = ( input : StringOrNumber) : string => {

    if(typeof input === 'number') return 'Number'
    else if( typeof input === 'string') return 'String';
    else return 'Wrong Input Type'

}

// --- Problem 4 -----

const getProperty = <X,Y extends keyof X> (obj : X, key: Y ) : X[Y] => {
    const result : X[Y] = obj[key];
    return result;
}

// --- Problem 5 -----
interface Book {
    title : string;
    author : string;
    publishedYear : number;
}

const toggleReadStatus = ( input : Book) =>{
    const updatedStatus = {
        ...input,
        isRead : true
    }

    return updatedStatus;
}


// --- Problem 6 ----
class Person {
    name : string;
    age : number;

    constructor(name : string, age : number){
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade : string;

    constructor(name : string, age : number, grade : string){
        super(name, age);
        this.grade = grade;
    }

    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}


// ---- Problem 7 -------
const getIntersection = (arr1 : number[], arr2 : number[]) => {

    let result : number[] = [];
    for(let i = 0; i< arr1.length; i++){
        if(arr2.includes(arr1[i]) && !result.includes(arr1[i])) result.push(arr1[i])
    }

    return result;
}




