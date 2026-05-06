// ---- Problem 1 ------

const filterEvenNumbers = (input : number[]) : number[] => {
    
    const result = input.filter((num) => num % 2 === 0 )
    return result

}

//const result = filterEvenNumbers([1, 2, 3, 4, 5, 6]);


// --- Problem 2 -----
const reverseString = (input : string) : string => {

    const len : number = input.length;
    let result : string = ''
    for(let i = len - 1; i >= 0; i-- ){
        result += input[i]
    }

    console.log(result);
    return result;

}

// Sample Input:
//reverseString("typescript");

//---- Problem 3 -----

type StringOrNumber = string | number;
const checkType = ( input : StringOrNumber) : string => {

    if(typeof input === 'number') return 'Number'
    else if( typeof input === 'string') return 'String';
    else return 'Wrong Input Type'

}

// --- Problem 4 -----


