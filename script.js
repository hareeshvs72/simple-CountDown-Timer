

 let timer = 20

//   counttime.innerHTML = timer
  

const counter = setInterval(()=>{
    let minitues = Math.floor(timer/60)
    let min = minitues  < 10?'0' + minitues: minitues
    let secondes = Math.floor(timer % 60 ) 
    let sec = secondes  < 10?'0' + secondes: secondes 
    let ogtimer = `${min } : ${sec} `

    if(timer>=60){
       
      if(timer>=60){
       timer--
       counttime.innerHTML = ogtimer
     }
     

    }
    else if(timer<0){
        clearInterval(counter)

    }
   
     else {
       timer--
       counttime.innerHTML = ogtimer
       
     }
     

},1000)