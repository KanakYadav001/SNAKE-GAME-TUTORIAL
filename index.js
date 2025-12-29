let bord = document.querySelector('.bord')


let borderwidth = 25
let borderheigth = 25


let col = Math.floor(bord.clientWidth / borderwidth)
let row = Math.floor(bord.clientHeight / borderheigth)


for(let i =0 ; i<col *row ;i++) {
    const block = document.createElement('div')
    block.classList.add('box')
    bord.appendChild(block)
}