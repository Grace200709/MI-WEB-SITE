// PAGE NAVIGATION

function showPage(id){

document.querySelectorAll(".page").forEach(page=>{
page.classList.remove("active")
})

setTimeout(()=>{
document.getElementById(id).classList.add("active")
},100)

}


// 🎵 MUSIC FIX (WORKS ON PHONE)

const music = document.getElementById("bgMusic")

function startMusic(){

if(music){
music.play().catch(()=>{})
}

}

// start music on first interaction
document.addEventListener("click", startMusic)


// 💖 OPTIONAL: SMALL SMOOTH SCROLL FEEL (EXTRA POLISH)

document.querySelectorAll("button").forEach(btn=>{
btn.addEventListener("click", ()=>{
document.body.style.transform="scale(0.98)"
setTimeout(()=>{
document.body.style.transform="scale(1)"
},150)
})
})
// 🚪 DOOR OPEN

function openDoor(){

document.getElementById("doorScreen").classList.add("open")

setTimeout(()=>{
document.getElementById("doorScreen").style.display="none"
startMusic() // start music after opening
},1500)

}