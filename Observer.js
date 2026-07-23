// let observers=[]

// function attach(observer){
//     observers.push(observer)
// }

// function detach(observer)
// {
//     let newObservers=[]
//     for(let i of observers){
//         if(i != observer){
//             newObservers.push(i)
//         }
//     }
//     observers = newObservers
// }

// function notify(){
//     for(let i of observers){
//         console.log(i + ":Notified")
//     }
// }

// attach("A")
// attach("B")
// attach("C")
// notify("exam")
// attach("D")
// detach("B")
// notify("festa")
let observers = [];

function attach(observer) {
    observers.push(observer);
}

function notify() {
    for (let i of observers) {

        if (i == "A") {
            console.log(i + " : Holiday");
        }
        else if (i == "B") {
            console.log(i + " : No Holiday");
        }
        else if (i == "C") {
            console.log(i + " : Fest");
        }
        else if (i == "D") {
            console.log(i + " : Exam");
        }

    }
}

attach("A");
attach("B");
attach("C");
attach("D");

notify();


const age=21
if(age<18){
    console.log("Not Eligible")
}
else if(age==18){
    console.log("Eligible,Congrats")
}
else{
    console.log("Eligible")
}