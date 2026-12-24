let input = document.querySelector("#display");
let task = document.querySelector("#list");


function add() {
    if(input.value == "") {
    alert("Please enter task")
} else {
    let note = document.createElement("li")
    note.innerHTML = `${input.value} <i class="fa-solid fa-trash"></i>`
    task.appendChild(note);
    input.value = "";
    note.querySelector("i").addEventListener("click", remove)
    function remove() {
        note.remove()
    }
}
}
