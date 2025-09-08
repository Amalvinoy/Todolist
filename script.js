function addTask(){
    task=taskInput.value
    console.log(task)

    if(task==""){
        alert("Please enter a task")
    }
    else{

        let li=document.createElement('li')

        
        li.innerHTML=`
        <div class="flex justify-evenly align-items-center">
            <img src="./tick.png" width="30px">
            
        ${task}
        <button onclick="editTask(this)"><img src="./edit.png" width="20px"></button>
        <button onclick="deleteTask(this)"><img src="./delete.png" width="20px"></button>
        </div>`
        taskList.appendChild(li)
        taskInput.value=" "
    }

}

function editTask(button){
    console.log(button)
    li=button.parentNode
    console.log(li)
    console.log(li.childNodes[2])
    currentText=li.childNodes[2].textContent
    console.log(currentText)
    newtest=prompt("Enter the edit",currentText)
    if(newtest){
        li.childNodes[2].textContent=newtest
    }
}

function deleteTask(button){
    console.log(button)
    console.log(button.closest("li"))
    let li=button.closest("li")
    li.remove()

}
