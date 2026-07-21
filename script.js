const divideNumbers = (firstNumber, secondNumber) => {
    return new Promise(function(resolve, reject){
        if(secondNumber == 0){
            reject("Error: Division by zero is not allowed.");
        }

        else{
            resolve(firstNumber / secondNumber);
        }
    });

};

const checkDivision = async (firstNumber, secondNumber) => {
    try{
        console.log("Dividing", firstNumber, "by", secondNumber);
        let result = await divideNumbers(firstNumber, secondNumber);

        console.log("Result:", result);
    }

    catch(err){
        console.log(err);        
    }

    finally{
        console.log("Task Completed");
    }

};


const ans = async() => {
await checkDivision(10, 2);
await checkDivision(64, 4);
await checkDivision(5, 0);
await checkDivision(81, 9);
await checkDivision(100, 5);
};

ans();