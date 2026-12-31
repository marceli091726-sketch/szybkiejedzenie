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
el('modal').onclick=e=>{if(e.target===el('modal'))el('modal').close()};
const days=['Poniedziałek','Wtorek','Środa','Czwartek','Piątek'];
const plans=[
 [7,'Pomidory, feta i fasola','Penne z białą fasolą','Kuskus po grecku','Chrupiące placki z fasolą','Gnocchi ze szpinakiem','Jajka w pomidorach'],
 [14,'Cytryna i sos sojowy','Makaron z tofu i marchewką','Curry z ciecierzycą','Łosoś z brokułem','Ryżowe nitki w sosie orzechowym','Pierogi z pieczarkami'],
 [21,'Prosto ze spiżarni','Świderki z tuńczykiem','Ziemniaki z jajkami sadzonymi','Kuskus z burakiem i fetą','Krem z groszku z grzanką','Tortille z pieczarkami'],
 [24,'Ciepło albo na wynos','Wrapy z hummusem','Soczewica w pomidorach','Ravioli z pomidorkami','Ryż z fasolą i kukurydzą','Grzanki z jajecznicą']
];
plans.forEach(([pic,title,...dishes],i)=>{
 const card=document.createElement('article');
 card.innerHTML=`<img loading="lazy" src="d${pic}.webp" alt="${dishes[pic-6-i*6]}"><small>Tydzień 0${i+1}</small><h3>${title}</h3><button aria-label="Zobacz menu na tydzień ${i+1}">Zobacz menu →</button>`;
 card.querySelector('button').onclick=()=>show(`<h3>${title}</h3><ul>${dishes.map((d,j)=>'<li><b>'+days[j]+'</b><br>'+d+'</li>').join('')}</ul>`);
 el('weeks').append(card);
});
for(const [page,name] of [[2,'Spis treści'],[6,'Penne z białą fasolą'],[31,'Plan tygodnia']]){
 const button=document.createElement('button');
 button.innerHTML=`<img src="${page}.webp" alt="" loading="lazy">${name} ↗`;
 button.onclick=()=>show(`<img src="${page}.webp" alt="${name}, strona ${page}">`);
 el('samples').append(button);
}
function https(url){try{return new URL(url).protocol==='https:'}catch{return false}}
const {cenaPLN,koszyk,dostawa}=oferta;
const priced=Number.isFinite(cenaPLN)&&cenaPLN>0;
if(priced)el('price').textContent=cenaPLN.toLocaleString('pl-PL',{style:'currency',currency:'PLN'});
if(https(koszyk)&&priced&&dostawa.trim()){
 document.querySelectorAll('.delivery').forEach(node=>node.textContent=dostawa);
 document.querySelectorAll('a[href="#kup"]').forEach(a=>a.href=koszyk);
 el('checkout').onclick=()=>location.assign(koszyk);
}else{
 el('checkout').onclick=()=>show('<h3>Wersja demonstracyjna</h3><p>Sprzedaż jeszcze nie ruszyła.<br>Nie pobieramy żadnych opłat.</p>');
}
for(const [key,label] of Object.entries({sprzedawca:'Sprzedawca',kontakt:'Kontakt',regulaminURL:'Regulamin sklepu',prywatnoscURL:'Polityka prywatności',prawaKonsumentaURL:'Prawa konsumenta'})){
 const link=key.endsWith('URL')&&https(oferta[key]);
 const node=document.createElement(link?'a':'div');
 if(link)node.href=oferta[key];
 node.textContent=label+(link?'':' – '+(oferta[key]||'do uzupełnienia'));
 el('legal').append(node,document.createElement('br'));
 if(!link)el('legal').lastChild.remove();
}
