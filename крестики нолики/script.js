let finish=false
let simbol='X'
let hod=1
let array=[
    ["Q","x","Z"],
    ["u","G","5"],
    ["S","R","Y"]
]
console.log(array[1][0])
function checkWinner(){
    if(array[0][0]=="X" && array[0][1]=='X' && array[0][2]=="X"){
        return "X"
    }
    if(array[1][0]=="X" && array[1][1]=='X' && array[1][2]=="X"){
        return "X"
    } 
    if(array[2][0]=="X" && array[2][1]=='X' && array[2][2]=="X"){
        return "X"
    }
     if(array[0][0]=="X" && array[1][0]=='X' && array[2][0]=="X"){
        return "X"
    }
    if(array[0][1]=="X" && array[1][1]=='X' && array[2][1]=="X"){
        return "X"
    }
    if(array[0][2]=="X" && array[1][2]=='X' && array[2][2]=="X"){
        return "X"
    }
    if(array[0][0]=="X" && array[1][1]=='X' && array[2][2]=="X"){
        return "X"
    }
    if(array[0][2]=="X" && array[1][1]=='X' && array[2][0]=="X"){
        return "X"
    }
    
    
    
    
    
    
    
    
    if(array[0][0]=="0" && array[0][1]=='0' && array[0][2]=="0"){
        return "0"
    }
    if(array[1][0]=="0" && array[1][1]=='0' && array[1][2]=="0"){
        return "0"
    }
    if(array[2][0]=="0" && array[2][1]=="0" && array[2][2]=="0"){
        return "0"
    } 
    if(array[0][0]=="0" && array[1][0]=='0' && array[2][0]=="0"){
        return "0"
    }
    if(array[0][1]=="0" && array[1][1]=='0' && array[2][1]=="0"){
        return "0"
    }
    if(array[0][2]=="0" && array[1][2]=='0' && array[2][2]=="0"){
        return "0"
    }
    if(array[0][0]=="0" && array[1][1]=='0' && array[2][2]=="0"){
        return "0"
    }
    if(array[0][2]=="0" && array[1][1]=='0' && array[2][0]=="0"){
        return "0"
    }
}
document.querySelector('table').onclick=function(){
    if(finish==true){
        return
    }
    let cell=event.target
    if(cell.tagName=="TABLE" || cell.tagName=="TBODY"){
        return
    }
    if(cell.innerHTML=="X" || cell.innerHTML=="0"){
        return
    }
    let row=cell.parentElement.rowIndex
    let collum=cell.cellIndex
    array[row][collum]=simbol
    console.log(array)
    cell.innerHTML=simbol
    hod++
    if(checkWinner()=="X"){
        setTimeout(() => {
            alert("X win")
            document.querySelector("span").innerHTML=''
            finish=true
        }, 100);
    }
    if(checkWinner()=="0"){
         setTimeout(() => {
             alert("0 win")
            document.querySelector("span").innerHTML=""
            finish=true
       }, 100);
    }
    if(hod==2 || hod==4 || hod==6 || hod==8){
        simbol="0"
        document.querySelector("span").innerHTML=simbol
    }
    else{
        simbol='X'
        document.querySelector("span").innerHTML=simbol

    }

}
