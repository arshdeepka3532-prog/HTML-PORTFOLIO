// const button=document.getElementsByClassName("relative flex")
// button.addEventListener('keydown',()=>{
//     document.h1.backgroudcolor="pink"
//  })
// const button=document.querySelectorAll("relative flex")
//  button.addEventListener("keydown", function(event) {
//     console.log("key pressed",event.key);
// });

document.querySelectorAll(".key")
document.addEventListener("keydown", function (event) {
    console.log("key pressed", event.key);
    let a = new Audio("/Audio/A0.mp3")
    if (event.key == "a") {
        a.play().then(() => {
            console.log("played")
        });
    }
    let b = new Audio("./Audio/A1.mp3")
    if (event.key == "b") {
        b.play().then(() => {
            console.log("played")
        });
    }
    let c = new Audio("./Audio/A2.mp3")
    if (event.key == "c") {
        c.play().then(() => {
            console.log("played")
        });
    }
    let d = new Audio("./Audio/A3.mp3")
    if (event.key == "d") {
        d.play().then(() => {
            console.log("played")
        });
    }
    let e = new Audio("./Audio/A4.mp3")
    if (event.key == "e") {
        e.play().then(() => {
            console.log("played")
        });
    }
    let f = new Audio("./Audio/A5.mp3")
    if (event.key == "f") {
        f.play().then(() => {
            console.log("played")
        });
    }
    let g = new Audio("./Audio/A6.mp3")
    if (event.key == "g") {
        g.play().then(() => {
            console.log("played")
        });
    }
    let h = new Audio("./Audio/A7.mp3")
    if (event.key == "h") {
        h.play().then(() => {
            console.log("played")
        });
    }
    let i = new Audio("./Audio/Ab1.mp3")
    if (event.key == "i") {
        i.play().then(() => {
            console.log("played")
        });
    }
    let j = new Audio("./Audio/Ab2.mp3")
    if (event.key == "j") {
        j.play().then(() => {
            console.log("played")
        });
    }
    let k = new Audio("./Audio/Ab3.mp3")
    if (event.key == "k") {
        k.play().then(() => {
            console.log("played")
        });
    }
    let l = new Audio("./Audio/Ab3.mp3")
    if (event.key == "l") {
        l.play().then(() => {
            console.log("played")
        });
    }

});



