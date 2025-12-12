let trilho = document.getElementById('trilho')
let html = document.querySelector('html')
let header = document.querySelector('header')

trilho.addEventListener('click', ()=>{
    trilho.classList.toggle('dark')
    html.classList.toggle('dark')
    header.classList.toggle('dark')
})