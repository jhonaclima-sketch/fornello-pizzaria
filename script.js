
var WHATS = "5542999999999";
var FREE_SHIP = 120, SHIP_FEE = 12;
var SIZES = [
  {id:"individual", label:"Individual · 25 cm", mult:0.72},
  {id:"media", label:"Média · 30 cm", mult:1},
  {id:"grande", label:"Grande · 40 cm", mult:1.38}
];
var EXTRAS = [
  {id:"burrata", label:"Burrata fresca", price:18},
  {id:"parma", label:"Presunto de Parma", price:22},
  {id:"azeite", label:"Azeite trufado", price:9},
  {id:"borda", label:"Borda recheada", price:14}
];
var PIZZAS = [
  {id:"margherita", name:"Margherita D.O.P.", cat:"classicas", tag:"A assinatura", price:68, img:"margherita.jpg",
   desc:"Molho de tomate San Marzano, fior di latte, manjericão da horta e azeite extravirgem. A pizza que inventou todas as outras."},
  {id:"diavola", name:"Diavola", cat:"classicas", tag:"Picante", price:82, img:"diavola.jpg",
   desc:"Salame picante artesanal, fior di latte, mel de pimenta e manjericão. Calor na medida, do forno e da pimenta."},
  {id:"burrata", name:"Burrata & Parma", cat:"especiais", tag:"Especial do chef", price:94, img:"burrata.jpg",
   desc:"Burrata cremosa no centro, presunto de Parma, rúcula fresca e redução de balsâmico sobre a base margherita."},
  {id:"formaggi", name:"Quattro Formaggi", cat:"especiais", tag:"Quatro queijos", price:86, img:"formaggi.jpg",
   desc:"Fior di latte, gorgonzola dolce, parmesão curado e provolone defumado, finalizada com mel de acácia."},
  {id:"funghi", name:"Funghi e Taleggio", cat:"especiais", tag:"Da estação", price:84, img:"funghi.jpg",
   desc:"Cogumelos frescos salteados na manteiga de ervas, queijo taleggio cremoso e tomilho sobre base branca."},
  {id:"doce", name:"Morango & Chocolate", cat:"doces", tag:"Para fechar", price:58, img:"doce.jpg",
   desc:"Creme de chocolate belga, morangos frescos e açúcar de confeiteiro sobre a massa leve da casa. Serve dois — ou um, sem julgamentos."}
];
var LAYERS = [
  {name:"A massa", desc:"48 horas de fermentação natural, aberta à mão para guardar o ar da cornicione.", img:"massa.jpg"},
  {name:"O molho", desc:"San Marzano D.O.P. amassado à mão com sal marinho — nunca cozido antes do forno.", img:"ingredientes.jpg"},
  {name:"O queijo", desc:"Fior di latte de búfala, cortado em tiras e escorrido para não encharcar a massa.", img:"fatia.jpg"},
  {name:"O toque verde", desc:"Manjericão da nossa horta, colhido na manhã do serviço e posto antes de assar.", img:"margherita.jpg"},
  {name:"O fogo", desc:"Noventa segundos a 485 °C, girada à mão, até a borda leopardar e o queijo borbulhar.", img:"forno.jpg"}
];

function money(v){ return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}); }
function $(s){ return document.querySelector(s); }

/* marquee */
(function(){
  var words = ["Fermentação de 48 horas","Forno a lenha","San Marzano D.O.P.","Fior di latte","Aberta à mão","485 °C"];
  var html = words.map(function(w){ return "<span>"+w+" <b>✦</b></span>"; }).join("");
  $("#marqueeTrack").innerHTML = html + html;
})();

/* nav */
window.addEventListener("scroll",function(){
  $("#nav").classList.toggle("scrolled", window.scrollY > 40);
},{passive:true});

/* brasas */
(function(){
  var hero = $(".hero");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (var i=0;i<26;i++){
    var e=document.createElement("span"); e.className="ember";
    var s=2+Math.random()*4;
    e.style.width=s+"px"; e.style.height=s+"px";
    e.style.left=(Math.random()*100)+"%";
    e.style.bottom=(-4-Math.random()*8)+"%";
    e.style.animationDuration=(7+Math.random()*9)+"s";
    e.style.animationDelay=(Math.random()*10)+"s";
    hero.appendChild(e);
  }
})();

/* inclinação 3D da pizza */
(function(){
  var stage=$("#pizzaStage"), disc=$("#pizzaDisc");
  function tilt(x,y){ disc.style.transform="perspective(900px) rotateY("+(x*10)+"deg) rotateX("+(-y*10)+"deg)"; }
  stage.addEventListener("pointermove",function(ev){
    var r=stage.getBoundingClientRect();
    tilt((ev.clientX-r.left)/r.width-.5,(ev.clientY-r.top)/r.height-.5);
  });
  stage.addEventListener("pointerleave",function(){ disc.style.transform=""; });
})();

/* camadas */
(function(){
  var list=$("#layerList"), img=$("#layerImg");
  LAYERS.forEach(function(l,i){
    var b=document.createElement("button");
    b.type="button"; b.className="layer-row"+(i===0?" active":"");
    b.innerHTML='<span class="n">0'+(i+1)+'</span><span><h3>'+l.name+'</h3><p>'+l.desc+'</p></span><span class="plus">+</span>';
    b.addEventListener("click",function(){
      list.querySelectorAll(".layer-row").forEach(function(r){r.classList.remove("active");});
      b.classList.add("active");
      img.style.transform="scale(1.06)";
      setTimeout(function(){ img.src=l.img; img.alt=l.name+" da pizza Fornello"; img.style.transform="scale(1)"; },180);
    });
    list.appendChild(b);
  });
})();

/* cardápio */
var grid=$("#menuGrid");
PIZZAS.forEach(function(p){
  var card=document.createElement("article");
  card.className="card reveal"; card.dataset.cat=p.cat;
  card.innerHTML =
    '<div class="ph"><img src="'+p.img+'" alt="Pizza '+p.name+'"><span class="tag">'+p.tag+'</span></div>'+
    '<div class="card-body"><h3>'+p.name+'</h3><p>'+p.desc+'</p>'+
    '<div class="card-foot"><span class="price">'+money(p.price)+' <small>média</small></span>'+
    '<button class="add-btn" type="button">Montar</button></div></div>';
  card.querySelector(".add-btn").addEventListener("click",function(){ openModal(p); });
  grid.appendChild(card);
});
$("#filters").addEventListener("click",function(ev){
  var btn=ev.target.closest(".filter"); if(!btn) return;
  document.querySelectorAll(".filter").forEach(function(f){f.classList.remove("active");});
  btn.classList.add("active");
  var f=btn.dataset.filter;
  grid.querySelectorAll(".card").forEach(function(c){
    c.classList.toggle("hide", f!=="todas" && c.dataset.cat!==f);
  });
});

/* modal */
var current=PIZZAS[0], selSize=SIZES[1], selExtras={}, qty=1;
function modalUnit(){
  var base=current.price*selSize.mult;
  var extra=EXTRAS.reduce(function(s,e){ return s+(selExtras[e.id]?e.price:0); },0);
  return base+extra;
}
function renderModal(){
  $("#qtyNum").textContent=qty;
  $("#modalPrice").textContent=money(modalUnit()*qty);
  $("#sizeChips").innerHTML=SIZES.map(function(s){
    return '<button type="button" class="chip'+(s.id===selSize.id?" active":"")+'" data-size="'+s.id+'">'+s.label+'</button>';
  }).join("");
  $("#extraChips").innerHTML=EXTRAS.map(function(e){
    return '<button type="button" class="chip'+(selExtras[e.id]?" active":"")+'" data-extra="'+e.id+'">'+e.label+' · +'+money(e.price)+'</button>';
  }).join("");
}
function openModal(p){
  current=p; selSize=SIZES[1]; selExtras={}; qty=1;
  $("#modalImg").src=p.img; $("#modalImg").alt="Pizza "+p.name;
  $("#modalTag").textContent=p.tag;
  $("#modalName").textContent=p.name;
  $("#modalDesc").textContent=p.desc;
  renderModal();
  $("#overlay").classList.add("open");
  $("#pizzaModal").classList.add("open");
  document.body.style.overflow="hidden";
}
function closeAll(){
  $("#overlay").classList.remove("open");
  $("#pizzaModal").classList.remove("open");
  $("#cartDrawer").classList.remove("open");
  document.body.style.overflow="";
}
$("#sizeChips").addEventListener("click",function(ev){
  var c=ev.target.closest("[data-size]"); if(!c) return;
  selSize=SIZES.filter(function(s){return s.id===c.dataset.size;})[0];
  renderModal();
});
$("#extraChips").addEventListener("click",function(ev){
  var c=ev.target.closest("[data-extra]"); if(!c) return;
  selExtras[c.dataset.extra]=!selExtras[c.dataset.extra];
  renderModal();
});
$("#qtyMinus").addEventListener("click",function(){ qty=Math.max(1,qty-1); renderModal(); });
$("#qtyPlus").addEventListener("click",function(){ qty=Math.min(20,qty+1); renderModal(); });
$("#closeModal").addEventListener("click",closeAll);
$("#overlay").addEventListener("click",closeAll);
document.addEventListener("keydown",function(ev){ if(ev.key==="Escape") closeAll(); });

/* carrinho */
var cart=[];
function cartKey(item){
  return item.pizza.id+"|"+item.size.id+"|"+EXTRAS.filter(function(e){return item.extras[e.id];}).map(function(e){return e.id;}).join(",");
}
$("#addToCart").addEventListener("click",function(){
  var item={pizza:current,size:selSize,extras:Object.assign({},selExtras),qty:qty,unit:modalUnit()};
  var found=cart.filter(function(i){return cartKey(i)===cartKey(item);})[0];
  if(found) found.qty+=qty; else cart.push(item);
  closeAll(); renderCart();
  toast(current.name+" adicionada ao pedido.");
  openCart();
});
function openCart(){
  $("#overlay").classList.add("open");
  $("#cartDrawer").classList.add("open");
  document.body.style.overflow="hidden";
}
$("#openCart").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeAll);

function renderCart(){
  var box=$("#cartItems");
  var count=cart.reduce(function(s,i){return s+i.qty;},0);
  $("#cartCount").textContent=count;
  if(!cart.length){
    box.innerHTML='<div class="empty"><b>O forno está aceso…</b>Seu pedido ainda está vazio.<br>Escolha uma pizza da Coleção.</div>';
  } else {
    box.innerHTML=cart.map(function(item,idx){
      var extras=EXTRAS.filter(function(e){return item.extras[e.id];}).map(function(e){return e.label;}).join(", ");
      return '<div class="cart-item"><img src="'+item.pizza.img+'" alt="">'+
        '<div><h4>'+item.pizza.name+'</h4><small>'+item.size.label+(extras?"<br>+ "+extras:"")+'</small>'+
        '<div class="qty"><button type="button" data-dec="'+idx+'" aria-label="Diminuir">−</button><b>'+item.qty+'</b>'+
        '<button type="button" data-inc="'+idx+'" aria-label="Aumentar">+</button></div></div>'+
        '<span class="line-price">'+money(item.unit*item.qty)+'</span></div>';
    }).join("");
  }
  var sub=cart.reduce(function(s,i){return s+i.unit*i.qty;},0);
  var ship=sub===0?0:(sub>=FREE_SHIP?0:SHIP_FEE);
  $("#subTotal").textContent=money(sub);
  $("#shipTotal").textContent=sub===0?"—":(ship===0?"Grátis":money(ship));
  $("#grandTotal").textContent=money(sub+ship);
  $("#shipFill").style.width=Math.min(100,sub/FREE_SHIP*100)+"%";
  $("#shipMsg").innerHTML=sub>=FREE_SHIP
    ? "<b>Entrega grátis</b> garantida. Bom apetite!"
    : "Faltam <b>"+money(FREE_SHIP-sub)+"</b> para a entrega sair grátis.";
}
$("#cartItems").addEventListener("click",function(ev){
  var inc=ev.target.closest("[data-inc]"), dec=ev.target.closest("[data-dec]");
  if(inc) cart[+inc.dataset.inc].qty=Math.min(20,cart[+inc.dataset.inc].qty+1);
  if(dec){
    var i=+dec.dataset.dec;
    cart[i].qty-=1;
    if(cart[i].qty<=0) cart.splice(i,1);
  }
  if(inc||dec) renderCart();
});
$("#checkoutBtn").addEventListener("click",function(){
  if(!cart.length){ toast("Escolha uma pizza primeiro — o forno espera."); return; }
  var lines=cart.map(function(item){
    var extras=EXTRAS.filter(function(e){return item.extras[e.id];}).map(function(e){return e.label;}).join(", ");
    return "• "+item.qty+"x "+item.pizza.name+" ("+item.size.label+")"+(extras?" + "+extras:"")+" — "+money(item.unit*item.qty);
  });
  var sub=cart.reduce(function(s,i){return s+i.unit*i.qty;},0);
  var ship=sub>=FREE_SHIP?0:SHIP_FEE;
  var msg="Olá, Fornello! Quero fazer um pedido:\n\n"+lines.join("\n")+
    "\n\nSubtotal: "+money(sub)+"\nEntrega: "+(ship===0?"Grátis":money(ship))+"\nTotal: "+money(sub+ship);
  window.open("https://wa.me/"+WHATS+"?text="+encodeURIComponent(msg),"_blank");
});
renderCart();
$("#modalTag").textContent=current.tag;
$("#modalName").textContent=current.name;
$("#modalDesc").textContent=current.desc;
renderModal();

/* reserva */
$("#reserveForm").addEventListener("submit",function(ev){
  ev.preventDefault();
  var name=$("#rName").value.trim(), date=$("#rDate").value, time=$("#rTime").value,
      people=$("#rPeople").value, occ=$("#rOccasion").value, msg=$("#reserveMsg");
  if(!name||!date||!time||!people){
    msg.textContent="Falta só um detalhe: preencha nome, data, horário e número de pessoas.";
    msg.classList.add("show"); return;
  }
  var d=new Date(date+"T12:00:00");
  var dateTxt=d.toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});
  msg.innerHTML="Perfeito, <b>"+name+"</b>! Mesa para "+people+", "+dateTxt+" às "+time+". Abrindo o WhatsApp para confirmar…";
  msg.classList.add("show");
  var text="Olá, Fornello! Quero reservar uma mesa.\n\nNome: "+name+"\nData: "+dateTxt+"\nHorário: "+time+"\nPessoas: "+people+"\nOcasião: "+occ;
  setTimeout(function(){
    window.open("https://wa.me/"+WHATS+"?text="+encodeURIComponent(text),"_blank");
  },700);
});

/* toast */
var toastTimer;
function toast(text){
  var t=$("#toast"); t.textContent=text; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){ t.classList.remove("show"); },3200);
}

/* revelação + contadores + temperatura */
function animateCount(el,target,dur){
  var start=null;
  function step(ts){
    if(!start) start=ts;
    var p=Math.min(1,(ts-start)/dur);
    el.textContent=Math.round(target*(1-Math.pow(1-p,3)));
    if(p<1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){
    if(!en.isIntersecting) return;
    en.target.classList.add("in");
    en.target.querySelectorAll("[data-count]").forEach(function(el){
      animateCount(el,+el.dataset.count,1800);
    });
    if(en.target.querySelector("#tempFill")){
      $("#tempFill").style.width="100%";
      animateCount($("#tempNum"),485,1800);
    }
    io.unobserve(en.target);
  });
},{threshold:.16});
document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

/* parallax */
(function(){
  var items=[].slice.call(document.querySelectorAll("[data-parallax],[data-parallax-bg]"));
  var ticking=false;
  function update(){
    items.forEach(function(el){
      var r=el.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) return;
      var off=(r.top+r.height/2-innerHeight/2);
      var f=parseFloat(el.dataset.parallax||el.dataset.parallaxBg||0);
      el.style.transform="translateY("+(-off*f)+"px)";
    });
    ticking=false;
  }
  window.addEventListener("scroll",function(){
    if(!ticking){ ticking=true; requestAnimationFrame(update); }
  },{passive:true});
  update();
})();
