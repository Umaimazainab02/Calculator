result = '';
const display = document.getElementById('display');
function updateDisplay() {
  display.value = result;
}
const buttons = document.querySelectorAll('input[type="button"]');
buttons.forEach(btn => {
    btn.addEventListener("click" ,()=> {
        const value = btn.value;
        if(value === 'C') {
            result = '';
        }
        else if(value === 'D'){
            result = result.slice(0, -1);
        }
        else if(value === '='){
            try{
                result = eval(result).toString();
                
            }
            catch{
                result = "Error";
            }
        }
        else if (value === '√') {
      try {
        result = Math.sqrt(eval(result)).toString();
      } catch {
        result = "Error";
      }
    }
    else {
      result += value; // number ya operator add karna
    }

    updateDisplay();
    });
});
updateDisplay();

