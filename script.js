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

let frontVar =  0, operation = "", backVar = 0;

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
            result = secondVar;
            break;
    }
    return result
}

let buttons = Array.from(document.querySelectorAll(".row>div"))
let displayNum = document.querySelector(".front-num");
let displayBackNum = document.querySelector(".back-num");

const updateDisplay = () => {
    displayNum.innerText = frontVar;
    displayBackNum.innerText = backVar;
}

const typeInput = (content) =>{
    if(content >= '0' && content <= '9'){
        return 'num';
    }
    else if(content === "CLR") return "CLR"
    else return 'op';
}

const updateNum = (num) => {
    frontVar = frontVar*10 + parseFloat(num);
    updateDisplay();
}

const updateOp = (op) => {
    backVar = operate(backVar, operation, frontVar);
    frontVar = 0;
    operation = op
    updateDisplay();
}

const clearCalculator = () => {
    frontVar = 0;
    backVar = 0;
    operation = "";
    updateDisplay();
}
const calculateResult = () => {
    let temporaryVariable = frontVar;
    frontVar = (backVar, operation, frontVar);
    backVar = temporaryVariable;
    updateDisplay();
    clearCalculator();
}

for(let button of buttons){
    button.addEventListener("click", ()=>{
        let content = button.innerText;
        switch (typeInput(content)) {
            case "num":
                updateNum(content);
                break;
            case "op":
                updateOp(content);
                break;
            case "CLR":
                clearCalculator();
                //updateDisplay(); //not put inside clear calculator as we wanna clear it inside calculateResult() but not update display
                break;
            case "EQ":
                calculateResult();
            default:
                break;
        }
    })
}