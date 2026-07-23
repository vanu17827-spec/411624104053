let observers=[]

function attach(observer){
    observers.push(observer)
}

function detach(observer)
{
    let newObservers=[]
    for(let i of observers){
        if(i != observer){
            newObservers.push(i)
        }
    }
    observers = newObservers
}