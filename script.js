const add = (a, b) => {
    return a+b;
}

const substraction = (a, b) => {
    return a-b;
}

const multiply = (a, b) => {
    return a*b;
}

const divide = (a, b) => {
    return a/b;
}

let frontVar =  0, operation, backVar = 0;

const operate = (firstVar, operation, secondVar) => {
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
            result = divide(firstVar, secondVar);
            break;
    
        default:
            break;
    }
    return result
}

let buttons = Array.from(document.querySelectorAll(".row>div"))
let displayNum = document.querySelector(".screen");
displayNum.innerText = frontVar;

const isNumOrOp = (content) =>{
    if(content >= '0' && content <= '9'){
        return 'num';
    }
    else return 'op';
}

const updateNum = (num) => {
    console.log(num);
    frontVar = frontVar*10 + parseFloat(num);
    displayNum.innerText = frontVar;
}

for(let button of buttons){
    button.addEventListener("click", ()=>{
        let content = button.innerText;
        switch (isNumOrOp(content)) {
            case "num":
                updateNum(content);
                break;
            case "op":
                updateOp(content);
                break;
            default:
                break;
        }
    })
}