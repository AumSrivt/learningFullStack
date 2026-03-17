let welcomeEl = document.getElementById("welcome-el")
let name = "Rishal"
let greeting = "Hi my name is "
welcomeEl.innerText = greeting + name
welcomeEl.innerText += "😀"




let myPoints = 3
function add3Points(){
    myPoints += 3
    
}

function remove1Point(){
    myPoints -= 1
}

add3Points()
add3Points()
add3Points()
remove1Point()
remove1Point()
