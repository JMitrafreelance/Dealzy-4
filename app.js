const defaultProducts = [
 {id:1,name:"Studio Wireless Headphones",category:"Audio · Wireless",price:2499,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"},
 {id:2,name:"Everyday Classic Watch",category:"Accessories · Minimal",price:1899,tag:"NEW",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85"},
 {id:3,name:"Velocity Running Sneakers",category:"Footwear · Sport",price:3299,tag:"TRENDING",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85"},
 {id:4,name:"Pocket Digital Camera",category:"Tech · Photography",price:5999,tag:"EDITOR'S PICK",image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85"},
 {id:5,name:"Modern Everyday Backpack",category:"Lifestyle · Travel",price:1599,tag:"JUST IN",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85"},
 {id:6,name:"Essential Skincare Set",category:"Beauty · Care",price:999,tag:"DEAL",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"},
 {id:7,name:"Ceramic Coffee Set",category:"Home · Kitchen",price:799,tag:"POPULAR",image:"https://images.unsplash.com/photo-1514228742587-6b1558fias?auto=format&fit=crop&w=700&q=85"},
 {id:8,name:"Sleek Desk Lamp",category:"Home · Lighting",price:1399,tag:"LIMITED",image:"https://images.unsplash.com/photo-150 alturas?auto=format&fit=crop&w=700&q=85"}
];
// Correct fallback images for the last two cards if a remote image is unavailable.
defaultProducts[6].image="https://images.unsplash.com/photo-1514228742587-6b1558fias?auto=format&fit=crop&w=700&q=85";
defaultProducts[7].image="https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85";
function getProducts(){try{const saved=JSON.parse(localStorage.getItem("dealzyProducts"));return Array.isArray(saved)?saved:defaultProducts}catch{return defaultProducts}}
function saveProducts(items){localStorage.setItem("dealzyProducts",JSON.stringify(items))}
let cart=0;
const grid=document.getElementById("productGrid");
if(grid){
 document.getElementById("year").textContent=new Date().getFullYear();
 function render(){grid.innerHTML=getProducts().map(p=>`<article class="product-card"><div class="product-image"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='https://placehold.co/600x600/f0f0eb/222?text=Dealzy'"><span class="tag">${escapeHtml(p.tag||"DEAL")}</span></div><div class="product-info"><div><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.category||"Featured")}</p></div><span class="price">₹${Number(p.price).toLocaleString("en-IN")}</span></div><button class="add-btn" data-add="${p.id}">ADD TO BAG +</button></article>`).join("")}
 grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){cart++;document.getElementById("cartCount").textContent=cart;showToast("Added to your bag")}});render();
 let index=0;const slides=document.getElementById("slides"),dots=document.getElementById("dots"),total=4;
 for(let i=0;i<total;i++){const d=document.createElement("button");d.className="dot"+(i===0?" active":"");d.setAttribute("aria-label",`Go to slide ${i+1}`);d.addEventListener("click",()=>go(i));dots.appendChild(d)}
 function go(n){index=(n+total)%total;slides.style.transform=`translateX(-${index*100}%)`;[...dots.children].forEach((d,i)=>d.classList.toggle("active",i===index))}
 document.getElementById("prevSlide").onclick=()=>go(index-1);document.getElementById("nextSlide").onclick=()=>go(index+1);
 let timer=setInterval(()=>go(index+1),4500);document.querySelector(".hero-slider").addEventListener("mouseenter",()=>clearInterval(timer));document.querySelector(".hero-slider").addEventListener("mouseleave",()=>timer=setInterval(()=>go(index+1),4500));
 document.getElementById("cartBtn").onclick=()=>showToast(`You have ${cart} item(s) in your bag`);
}
function showToast(message){const t=document.getElementById("toast");if(!t)return;t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
