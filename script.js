  let display = document.getElementById("display");
        let isCalculated = false;

        function append(value) {
            // Agar pichli calculation khatam ho chuki ho aur naya number click ho, to screen reset ho jaye
            if (isCalculated) {
                if (!['+', '-', '*', '/', '%', '^'].includes(value)) {
                    display.innerText = "0";
                }
                isCalculated = false;
            }

            if (display.innerText === "0" && value !== ".") {
                if (['+', '*', '/', '%', '^', ')'].includes(value)) return; // Prevent initial operator errors
                display.innerText = value;
            } else {
                display.innerText += value;
            }
        }

        function clearDisplay() {
            display.innerText = "0";
            isCalculated = false;
        }

        function deleteLast() {
            if (isCalculated) return;
            display.innerText = display.innerText.slice(0, -1);
            if (display.innerText === "") display.innerText = "0";
        }

        function calculate() {
            if (display.innerText === "0" || display.innerText === "") return;
            
            try {
                let exp = display.innerText;
                
                // 1. Convert Math percentage patterns (e.g., '50%' into '(50/100)')
                exp = exp.replace(/(\d+(\.\d+)?)%/g, '($1/100)');
                
                // 2. Structural Exponentiation replacement using clean evaluation loops (e.g., '2^3' into 'Math.pow(2,3)')
                while(exp.includes('^')) {
                    exp = exp.replace(/(\d+(\.\d+)?|\([^)]+\))\^(\d+(\.\d+)?|\([^)]+\))/, 'Math.pow($1,$3)');
                }

                // Dynamic Function compilation instead of direct raw eval for safety & precision control
                let result = Function(`"use strict"; return (${exp})`)();
                
                if (result === undefined || isNaN(result) || !isFinite(result)) {
                    throw new Error("Syntax Error");
                }

                // Handle fractional decimals cleanly to avoid floating point bugs
                if (result.toString().includes('.') && result.toString().split('.')[1].length > 6) {
                    result = parseFloat(result.toFixed(6));
                }

                display.innerText = result;
                isCalculated = true;
                
            } catch (error) {
                display.innerText = "Error";
                isCalculated = true;
            }
        }