const el=id=>document.getElementById(id);
function menu(open){
 el('links').classList.toggle('open',open);
 el('menu').setAttribute('aria-expanded',open);
 el('menu').textContent=open?'×':'☰';
}
el('menu').onclick=()=>menu(!el('links').classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==el('menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
function show(html){
 el('content').innerHTML=html;
 el('modal').showModal();
 el('modal').scrollTop=0;
}
el('closeModal').onclick=()=>el('modal').close();
el('modal').onclick=e=>{if(e.target===el('modal'))el('modal').close()};
document.querySelectorAll('[data-plan]').forEach(button=>{
 button.onclick=()=>show('<img src="31.webp" alt="Twój tydzień po pracy, strona 31">');
});
function https(url){try{return new URL(url).protocol==='https:'}catch{return false}}
const {cenaPLN,koszyk,dostawa}=oferta;
const price=cenaPLN.toLocaleString('pl-PL',{style:'currency',currency:'PLN'});
document.querySelectorAll('[data-price]').forEach(node=>node.textContent=price);
document.querySelectorAll('.delivery').forEach(node=>node.textContent=dostawa);
document.querySelectorAll('[data-buy]').forEach(a=>a.href=koszyk);
for(const [key,label] of Object.entries({sprzedawca:'Sprzedawca',kontakt:'Kontakt',regulaminURL:'Regulamin sklepu',prywatnoscURL:'Polityka prywatności',prawaKonsumentaURL:'Prawa konsumenta'})){
 if(!oferta[key])continue;
 const link=key.endsWith('URL')&&https(oferta[key]);
 const node=document.createElement(link?'a':'div');
 if(link)node.href=oferta[key];
 node.textContent=label+(link?'':' – '+oferta[key]);
 el('legal').append(node,document.createElement('br'));
 if(!link)el('legal').lastChild.remove();
}
