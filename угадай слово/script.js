let atems = 5
let kategori = []
let allSymbols = []
let secretWord = "ракета"
let autPut = ""

for (let i = 0; i < secretWord.length; i++) {
    autPut = autPut + "*"
}

document.querySelector(".secret_word").value = autPut
document.querySelector(".sWordLen").innerHTML = secretWord.length



function start(){
    secretWord = randomElement(kategori)
    autPut = ""
    for (let i = 0; i < secretWord.length; i++) {
        autPut = autPut + "*"
    }
    
    document.querySelector(".secret_word").value = autPut
    document.querySelector(".sWordLen").innerHTML = secretWord.length
}



document.querySelector(".check_letter").onclick = function () {
    let letter = document.querySelector(".letter").value           //в переменной леттер лежит буква которую мы вводим\\
    allSymbols.push(letter)
    console.log(allSymbols)
    let out=""
    for (let i = 0; i < secretWord.length; i++) {
        if (allSymbols.indexOf(secretWord[i].toLowerCase()) != -1 || allSymbols.indexOf(secretWord[i].toUpperCase()) != -1) {
            out = out + secretWord[i]
            console.log('a')
        }
        else {
            out = out + '*'
        }

    }
    document.querySelector(".secret_word").value = out
    if(secretWord.indexOf(letter.toLowerCase()) == -1 && secretWord.indexOf(letter.toUpperCase()) == -1){
        atems = atems-1
    }document.querySelector(".attempt").innerHTML = atems 
    if(atems==0){
        document.querySelector(".check_letter").disabled=true 
    }
    if(secretWord==out){
        document.querySelector(".check_letter").disabled=true
        document.querySelector(".result").innerHTML="Победа. 'Я вас поздравляю'"
    }
}


document.querySelector('.new_game').onclick=function(){
    atems=5
    document.querySelector(".attempt").innerHTML = atems 
    start()
    document.querySelector(".check_letter").disabled=false
    document.querySelector(".result").innerHTML="Попробуй угадать.Вводи по одной букве"
    allSymbols=[]
}





document.querySelector(".button-games").onmouseover=function(){
    document.querySelector(".main").classList.remove("bg-colors")
    document.querySelector(".main").classList.remove("bg-animals")
    document.querySelector(".main").classList.remove("bg-youtub")
    document.querySelector(".main").classList.add('bg-game')
}
document.querySelector(".button-colors").onmouseover=function(){
    document.querySelector(".main").classList.remove("bg-game")
    document.querySelector(".main").classList.remove("bg-animals")
    document.querySelector(".main").classList.remove("bg-youtub")
    document.querySelector(".main").classList.add('bg-colors')
}
document.querySelector(".button-animals").onmouseover=function(){
    document.querySelector(".main").classList.remove("bg-colors")
    document.querySelector(".main").classList.remove("bg-game")
    document.querySelector(".main").classList.remove("bg-youtub")
    document.querySelector(".main").classList.add('bg-animals')
}
document.querySelector(".button-youtuber").onmouseover=function(){
    document.querySelector(".main").classList.remove("bg-colors")
    document.querySelector(".main").classList.remove("bg-animals")
    document.querySelector(".main").classList.remove("bg-game")
    document.querySelector(".main").classList.add('bg-youtub')
}














document.querySelector('.button-colors').onclick=function(){
    document.querySelector(".game").classList.remove("game-hidden") 
    document.querySelector(".buttons").classList.add("hidden")
    let colors = ["красный" , "зеленый" ,"синий","черный","желтый"]
    secretWord = randomElement(colors)
    kategori = colors
    start()
}
document.querySelector('.button-animals').onclick=function(){
    document.querySelector(".game").classList.remove("game-hidden") 
    document.querySelector(".buttons").classList.add("hidden")
    let colors = ["тигр","кит","пес","кот","лев","гепард","зебра","крокодил","жираф","попугай"]
    secretWord = randomElement(colors)
    kategori = colors
    start()
}
document.querySelector('.button-youtuber').onclick=function(){
    document.querySelector(".game").classList.remove("game-hidden") 
    document.querySelector(".buttons").classList.add("hidden")
    let colors = ["гермиона" , "палочка" ,"рон","гарри","дамблдор","акцио","хагрид","воландеморт","сириус","малфой","снегг"]
    secretWord = randomElement(colors)
    kategori = colors
    start()
}

document.querySelector('.button-games').onclick=function(){
    document.querySelector(".game").classList.remove("game-hidden") 
    document.querySelector(".buttons").classList.add("hidden")
    let colors = ["майнкрафт","роблокс","стендофф","нуанКет"]
    secretWord = randomElement(colors)
    kategori = colors
    start()
}











function randomElement(arrive) {
    let element = Math.floor(Math.random() * arrive.length)
    return arrive[element]
}







