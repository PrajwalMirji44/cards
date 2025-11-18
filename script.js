let main = document.querySelector('main')

let btn = document.querySelector('button')
btn.addEventListener('click',function(){
    let div = document.createElement('div')

    let x = Math.random()*100
    let y = Math.random()*100

    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);
    let r = Math.floor(Math.random()*360);
    div.style.height = '100px'
    div.style.width = '100px'
    div.style.position = 'absolute'
    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    
    div.style.left = x+'%'
    div.style.top = y+'%'
    div.style.rotate = r+'deg'
    

    main.appendChild(div)
})