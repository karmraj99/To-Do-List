let add = document.querySelector(`.add`);
let input = document.querySelector(`.taskInput`);
let ul = document.querySelector(`ul`);
let numTask =document.querySelector(`.numTask`)

function totalTask(){
    numTask.innerText=ul.children.length;
}

add.addEventListener(`click`, function(){
    if(input.value != ``){
    let li = document.createElement(`li`);
    li.innerText=input.value;
    input.value =``;

    let delbut = document.createElement(`button`);
    delbut.innerText = `Delete`;
    delbut.classList.add(`delete`);

    li.appendChild(delbut);
    ul.appendChild(li);
    totalTask();}
    else{return 0};
})

ul.addEventListener(`click`,function (event){
    if(event.target.nodeName === `BUTTON`){
        let delList = event.target.parentElement;
        delList.remove();
    }

    totalTask();
})