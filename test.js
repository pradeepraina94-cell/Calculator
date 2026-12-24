let display = document.querySelector("#display");

function append(value) {
    display.value += value;
}

function Cleardata() {
    display.value = "";
}

function Delete () {
    display.value = display.value.slice(0,-1)
};

function calculate(){
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}