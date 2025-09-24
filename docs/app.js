
const p = document.getElementById('picker');
const h = document.getElementById('hex');
const pal = document.getElementById('palette');
function addSwatch(hex){
  const d=document.createElement('div');d.className='sw';d.style.background=hex;d.innerHTML=`<span>${hex}</span><button>copy</button>`;d.querySelector('button').onclick=()=>navigator.clipboard.writeText(hex);pal.prepend(d)
}
p.addEventListener('input',()=>{h.value=p.value;addSwatch(p.value)});
h.addEventListener('change',()=>{const v=h.value.startsWith('#')?h.value:'#'+h.value;addSwatch(v)});
