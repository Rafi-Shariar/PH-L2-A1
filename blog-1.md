# Topic-1: Why 'unkown' is better then '`any`'? Exploring the concept of 'type narrowing'.

### Introduction.

We know, the core concept of typescript is based on `Types`. We must strictly mention types of our variables/functions to ensure bug-free clean reliable code. But, in real life scenario sometime's its difficult to define the type of the result & here we use 2 of typescript's inclusive types ``any`` & `unknown`. `any` & `unknown` is basically nearly similar kind of type. Both includes all the other types in them selves so its suitable to use these when we aren't sure about the type. 

### Why is `unknown` is better then `any` ?
When we use '`any`' as type in our code. We basically told typescript to stop checking that variable. So, typescript avoids that variable & don't restrict us from using it in a wrong manner which can later cause runtime errors. For example
```
const name : `any` = 'Rafi'
console.log( name.toFixed(2) )
```

In the above code, typescript won't give any warning to us & let us run the code. But, when we will run this code we will encounter an TypeError, as string don't have toFixed() functions. This can break the whole system & this is the downside of type '`any`'. For this reason  '`any`' is also labbled as "type safety hole". 

### What if we use '``unknown``' ?
If we use type '``unknown``', typescript won't let us do this silly mistakes. We can use it when we aren't sure about the type but when we want to use that variable we have to strictly tell about a type & then act accordingly. For example
```
let name : unknown = 'Rafi Shariar'
if( type of name === 'string' ) name = name.toUpperCase();
else (type of name === 'number) name = name + 2;
```
Here, we have breaked down the type `unknown` & specified types to operate of the variable accordingly. By this the "safety hole" of type '`any`' is removed. 

## Type Narrowing
type narrowing is a process where we use type-gaurd like 'typeof' or 'instanceof' to check the variable at runtime & specify operations based of that data type.
For example, 
```
let a:unknown = 12;
if(type of a === 'string'){
    //do string operations
}
else if(type of a === 'number' ){
    //do number operations
}
else{
    // still unknown
}
```
Here, type `unknown` contains every type from `number/string/object/array/class` but when we specified a type, that block only contains properties of that specific type because here type `unknown` which contains multiple types has narrowed down to a single type. This is called "type narrowing". 

## Conclusion
So in conclution, we can say, to ensure bug free & realible code we should use type '`unknown`' instead of type '`any`' when ever possible.

