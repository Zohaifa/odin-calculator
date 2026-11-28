const add = (a, b) => {
    return a+b;
}

const substraction = (a, b) => {
    return a-b;
}

const multiply = (a, b) => {
    return a*b;
}

const division = (a, b) => {
    return a/b;
}

let firstVar, operation, secondVar;

const operator = (firstVar, operation, secondVar) => {
    let result;
    switch (operation) {
        case "+":
            result = add(firstVar, secondVar);
            break;
        case "-":
            result = substraction(firstVar, secondVar);
            break;
    
        case "*":
            result = multiply(firstVar, secondVar);
            break;
    
        case "/":
            result = division(firstVar, secondVar);
            break;
    
        default:
            break;
    }
}
