const burger=document.getElementById('burger');const nav=document.getElementById('nav');burger.addEventListener('click',()=>nav.classList.toggle('show'))
const sr=()=>{const els=[...document.querySelectorAll('.reveal')];const f=()=>{const h=window.innerHeight;els.forEach(el=>{const r=el.getBoundingClientRect().top;if(r<h-60)el.classList.add('show')})};f();window.addEventListener('scroll',f)};sr()
document.querySelectorAll('.acc-head').forEach(b=>{b.addEventListener('click',()=>{const body=b.nextElementSibling;const open=body.style.display==='block';document.querySelectorAll('.acc-body').forEach(x=>x.style.display='none');body.style.display=open?'none':'block'})})
const form=document.getElementById('bookForm');const toast=document.getElementById('toast');form.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const name=data.get('name')||'';const phone=data.get('phone')||'';const email=data.get('email')||'';const date=data.get('date')||'';const tour=data.get('tour')||'';const people=parseInt(data.get('people')||'0',10);if(name.length<2||phone.length<6||!email.includes('@')||!date||!tour||people<1)return;toast.style.opacity='1';toast.style.transform='translateX(-50%)';setTimeout(()=>{toast.style.opacity='0';toast.style.transform='translateX(-50%) translateY(30px)';form.reset()},1800)})

const bookBtns = document.querySelectorAll(".card .btn.full");



const checkboxes = document.querySelectorAll(".tour");
const totalEl = document.getElementById("total");

function updateTotal() {
  let sum = 0;
  checkboxes.forEach(cb => {
    if (cb.checked) sum += parseInt(cb.dataset.price);
  });
  totalEl.textContent = sum;
}


