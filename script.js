const container= document.getElementById('container');
const resetBtn = document.getElementById('reset-btn');
function createGrid(size){
    container.innerHTML='';
    const squareSize=960/size;
    for(let i=0;i<size*size;i++){
        const square=document.createElement('div');
        square.classList.add('grid-square');
        square.style.width=`${squareSize}px`;
        square.style.height=`${squareSize}px`;
        addHoverEffect(square);
        container.appendChild(square);
    }
}
function addHoverEffect(square){
    square.addEventListener('mouseover',()=>{
        square.style.backgroundColor='black';
    });
}
resetBtn.addEventListener('click',()=>{
    let newSize=prompt("Enter new grid size (1-100):");
    newSize=Number(newSize);
    if(newSize>=1 && newSize<=100){
        createGrid(newSize);
    }else{
        alert("Invalid size! Please enter a number between 1 and 100.");
    }
});
createGrid(16);