import './style.css'
import {homePage} from "./home"
import {menuPage} from './menu'
const contentDiv = document.getElementById('content')
const navBUttons= document.getElementById('navButtons')
homePage.display()
function clearDisplay() {
    while (contentDiv.firstChild){
        contentDiv.removeChild(contentDiv.lastChild)
    }
}

navBUttons.addEventListener('click', (event)=>{
    console.log(event.target.tagName)
    if (event.target.tagName=='BUTTON'){
        clearDisplay()
        if (event.target.textContent=='Home'){
            homePage.display()
        } else if (event.target.textContent=='Menu'){
            menuPage.display()
        }
    }
})

console.log('working')