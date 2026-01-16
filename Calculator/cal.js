 let display = document.getElementById("display");
 let buttons = document.querySelectorAll("button");
 let currentInput = "";

        
        for (let i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function () {
                let buttonText = this.innerText;
                if (buttonText === "C") {
                    currentInput = "";
                    display.value = "";
                }
                else if (buttonText === "=") {
                    try {
                        currentInput = eval(currentInput);
                        display.value = currentInput;
                    } catch (error) {
                        display.value = "Error";
                        currentInput = "";
                    }
                }
                else {
                    currentInput = currentInput + buttonText;
                    display.value = currentInput;
                }
            });
        }
   