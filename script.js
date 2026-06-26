const taskInput = document.getElementById("taskInput");
const addTask = document.getElementById("addTask");
const mainTaskDisplayContainer = document.getElementById("mainTaskDisplayContainer");




const tasks=[];
addTask.addEventListener("click", ()=>{
 
  tasks.push(taskInput.value);
  
  localStorage.setItem("task",JSON.stringify(tasks));
  localStorage.getItem("task")
  console.log(tasks)

//   create the main layout div
const individualTasklayout = document.createElement("div");

// div  of main task
const mainTaskDiv = document.createElement("div");

//checkboxbutton
const checkBoxButton = document.createElement("button");


//main task
const mainTask = document.createElement("span");


//delete button div
const deleteButtondiv = document.createElement("div");
const deleteButtonIcon = document.createElement("i");




//create child of individualtasklayout
individualTasklayout.appendChild(mainTaskDiv)
mainTaskDiv.appendChild(checkBoxButton)
mainTaskDiv.appendChild(mainTask)
individualTasklayout.appendChild(deleteButtondiv)
deleteButtondiv.appendChild(deleteButtonIcon)
console.log(individualTasklayout)


mainTaskDisplayContainer.appendChild(individualTasklayout)

//task input 

   mainTask.innerText = taskInput.value;
   const taskText = taskInput.value;
 taskInput.value="";

individualTasklayout.className="w-full overflow-auto bg-[#262624] h-auto justify-between group flex gap-3 px-2 md:px-10 py-5 border border-[grey] rounded-[10px] mt-[20px]";
mainTaskDiv.className="h-auto flex gap-3"; 
checkBoxButton.className="h-[30px] w-[50px] border border-[grey] rounded-2xl cursor-pointer";
mainTask.className="text-[white]";
deleteButtondiv.className="h-[30px] w-[50px] border border-[#262624] group-hover:border-[grey] rounded-2xl cursor-pointer text-center";
deleteButtonIcon.className="ri-delete-bin-7-line text-[#262624] group-hover:text-[white] text-[1.2em]";

})
