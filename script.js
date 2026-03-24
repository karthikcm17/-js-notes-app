let notes = [];

function notesapp() {
    const listElement = document.getElementById('notelist');
    listElement.innerHTML = '';

    notes.forEach((text, index) => {
        listElement.innerHTML +=
        `
            <ul class = "list-group">
                <li class="list-group-item">
                    <span>${text}</span>
                    <button class = "btn btn-outline-success" onclick = "editnote(${index})"> Edit </button>
                    <button class = "btn btn-outline-danger" onclick = "deletenote(${index})"> Delete </button>
                </li>
            </ul>
        `;
    });
}

function addnote() {
    const input = document.getElementById('noteinput');
    if (input.value !== "") {
        notes.push(input.value);
        input.value = "";
        notesapp();
    } else
    {
        alert("Enter any Tasks to proceed..!");
    }
}

function editnote(index) {
    const newvalue = prompt("Change note to:", notes[index]);
    if (newvalue !== null) {
        notes[index] = newvalue;
        notesapp();
    }
}

function deletenote(index) {
    notes.splice(index, 1);
    notesapp();
}

notesapp();