(() => {
 "use strict";
 const P=[
  ["skimmail","SkimMail","skimmail.png","#b18aff","https://nareshkr3-hash.github.io/SkimMail/",[".NET Framework","Windows","Gmail API","OAuth 2.0"]],
  ["windows-flash","Windows Flash","windows-flash.svg","#ffd65a","https://nareshkr3-hash.github.io/Windows-Flash/",[".NET Framework","Windows","Desktop UI"]],
  ["all-for-one","All for One","all-for-one.png","#479fff","https://github.com/NareshKr3-hash/All-for-One",["JavaScript","Java","Python","CSS"]],
  ["neti-verse","Neti-Verse","neti-verse.png","#82a6ff","https://neti-verse.buzz/",["Next.js","JavaScript","HTML","CSS"]],
  ["portfolio","Portfolio","portfolio.svg","#56dfec","https://nareshkr3-hash.github.io/me/",["HTML","CSS","JavaScript","SVG"]]
 ];
 const $=id=>document.getElementById(id), viewport=$("viewport"), stage=$("stage");
 const shell=document.querySelector(".shell"),dock=document.querySelector(".bottom");
 const dockHandle=document.createElement("button");dockHandle.className="dock-handle";dockHandle.textContent="⋮⋮";dockHandle.title="Drag project dock or open dock options";dockHandle.setAttribute("aria-label","Project dock options");
 dock.prepend(dockHandle);
 const dockMenu=document.createElement("div");dockMenu.className="dock-menu";dockMenu.hidden=true;
 dockMenu.innerHTML='<strong>Project dock</strong><button data-position="bottom">Bottom</button><button data-position="left">Left</button><button data-position="right">Right</button><button id="dock-hide">Minimize dock</button>';
 document.body.append(dockMenu);
 function dockState(pos,hidden){
  shell.dataset.dock=["bottom","left","right"].includes(pos)?pos:"bottom";
  shell.dataset.dockHidden=String(hidden);
  $("dock-hide").textContent=hidden?"Expand dock":"Minimize dock";
  dockHandle.textContent=hidden?"⌃":"⋮⋮";
  dockHandle.title=hidden?"Expand taskbar":"Drag taskbar or open dock options";
  dockHandle.setAttribute("aria-label",hidden?"Expand taskbar":"Taskbar options");
  dockMenu.querySelectorAll("[data-position]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.position===shell.dataset.dock)));
  try{localStorage.setItem("nk-studio-dock",JSON.stringify([shell.dataset.dock,hidden]))}catch{}
 }
 let saved=["bottom",false];try{saved=JSON.parse(localStorage.getItem("nk-studio-dock"))||saved}catch{}
 dockState(saved[0],!!saved[1]);
 dockHandle.onclick=()=>{
  if(shell.dataset.dockHidden==="true"){dockState(shell.dataset.dock,false);dockMenu.hidden=true;return}
  dockMenu.hidden=!dockMenu.hidden;
  const r=dockHandle.getBoundingClientRect(),m=dockMenu.getBoundingClientRect();
  dockMenu.style.left=Math.max(8,Math.min(innerWidth-m.width-8,r.left))+"px";
  dockMenu.style.top=Math.max(8,Math.min(innerHeight-m.height-8,r.top-m.height-8))+"px";
 };
 dockMenu.querySelectorAll("[data-position]").forEach(b=>b.onclick=()=>{dockState(b.dataset.position,false);dockMenu.hidden=true});
 $("dock-hide").onclick=()=>{dockState(shell.dataset.dock,shell.dataset.dockHidden!=="true");dockMenu.hidden=true};
 document.addEventListener("pointerdown",e=>{if(!dockMenu.contains(e.target)&&e.target!==dockHandle)dockMenu.hidden=true});
 let dockDrag=null,dockMoved=false;
 dockHandle.addEventListener("pointerdown",e=>{dockDrag={x:e.clientX,y:e.clientY};dockMoved=false;dockHandle.setPointerCapture(e.pointerId)});
 dockHandle.addEventListener("pointermove",e=>{if(dockDrag&&Math.hypot(e.clientX-dockDrag.x,e.clientY-dockDrag.y)>7)dockMoved=true});
 dockHandle.addEventListener("pointerup",e=>{
  if(dockDrag&&dockMoved){
   const pos=e.clientY>innerHeight*.72?"bottom":e.clientX<innerWidth*.5?"left":"right";
   dockState(pos,false);dockMenu.hidden=true;
  }
  dockDrag=null;
 });
 dockHandle.addEventListener("click",e=>{if(dockMoved){e.stopImmediatePropagation();dockMoved=false}},true);
 dockHandle.addEventListener("pointercancel",()=>{dockDrag=null;dockMoved=false});
 const imgs=P.map(p=>{const im=new Image();im.src=window.NK_ASSETS[p[2]];return im});
 let selected=-1, engine=null;
 const bar=document.createElement("nav");bar.className="studio-bar";bar.setAttribute("aria-label","Studio navigation");
 bar.innerHTML='<button class="studio-brand" id="studio-home"><b>NK</b><span><strong>Project Studio</strong><small>Interactive 3D portfolio</small></span></button><div class="studio-links"><button id="studio-projects">Projects</button><button id="studio-about">About</button><button id="studio-contact">Contact</button></div><a id="github-link" href="https://github.com/nareshkr3-hash" target="_blank" rel="noopener noreferrer">GitHub ↗</a>';
 stage.append(bar);
 const dialog=document.createElement("dialog");dialog.className="studio-dialog";
 dialog.innerHTML='<button class="dialog-close" aria-label="Close">×</button><h2 id="dialog-title"></h2><p id="dialog-text"></p><a href="https://github.com/nareshkr3-hash" target="_blank" rel="noopener noreferrer">Visit GitHub profile ↗</a><p><a href="projects.html">Browse project directory →</a></p>';
 stage.append(dialog);
 dialog.querySelector("button").onclick=()=>dialog.close();
 function info(contact){$("dialog-title").textContent=contact?"Contact":"About Project Studio";$("dialog-text").textContent=contact?"Find my projects and contact options on my GitHub profile.":"Explore Naresh Kr’s projects and the technologies behind them. Select a floating icon to watch its build journey." ;dialog.showModal()}
 $("studio-about").onclick=()=>info(false);$("studio-contact").onclick=()=>info(true);
 $("studio-home").onclick=()=>{choose(-1);engine?.reset()};
 $("studio-projects").onclick=()=>{choose(-1);engine?.reset()};
 const caption=document.createElement("div");caption.className="factory-caption";caption.innerHTML="<strong>NK</strong> · Project factory";stage.append(caption);
 function choose(i,hash=true){
  if(i>=0&&i===selected&&hash){engine?.replay();return}
  selected=i;stage.dataset.view=i<0?"gallery":"detail";
  caption.textContent=i<0?"NK · Project factory":"NK · "+P[i][1];
  $("detail-info").hidden=i<0;
  if(i>=0){
   document.documentElement.style.setProperty("--accent",P[i][3]);
   $("tech-list").replaceChildren(...P[i][5].map(t=>{const s=document.createElement("span");s.textContent=t;return s}));
   $("visit").href=P[i][4];
  }
  [...$("project-nav").children].forEach((b,n)=>b.setAttribute("aria-current",String(n===i)));
  engine?.select(i);
  if(hash){const h=i<0?"#projects":"#project/"+P[i][0];if(location.hash!==h)history.pushState(null,"",h)}
 }
 P.forEach((p,i)=>{
  const b=document.createElement("button");b.style.setProperty("--c",p[3]);b.title=p[1];
  const im=document.createElement("img");im.src="assets/"+p[2];im.alt="";
  const s=document.createElement("span");s.textContent=p[1];b.append(im,s);b.onclick=()=>choose(i);$("project-nav").append(b);
 });
 $("replay").onclick=()=>engine?.replay();
 $("replay").textContent="↻ Replay";
 function read(){return P.findIndex(p=>location.hash==="#project/"+p[0])}
 function restore(){const i=read();if(i!==selected)choose(i,false)}
 addEventListener("hashchange",restore);addEventListener("popstate",restore);
 const tools=dock.querySelector(".actions");tools.classList.add("dock-actions");
 tools.insertAdjacentHTML("afterbegin",'<button class="control" id="to-start" title="Return to starting platform">← Start</button>');
 tools.insertAdjacentHTML("beforeend",'<button class="control" id="zoom-out" title="Zoom out" aria-label="Zoom out">−</button><button class="control" id="zoom-in" title="Zoom in" aria-label="Zoom in">+</button><button class="control" id="reset-view" title="Reset camera view">Reset view</button><button class="control" id="hide-taskbar" title="Minimize taskbar">Minimize</button>');
 $("to-start").onclick=()=>{if(selected>=0)choose(-1);else engine?.seek(0)};
 $("hide-taskbar").onclick=()=>{dockState(shell.dataset.dock,true);dockMenu.hidden=true};
 $("zoom-in").onclick=()=>engine?.zoom(1.18);
 $("zoom-out").onclick=()=>engine?.zoom(1/1.18);
 $("reset-view").onclick=()=>engine?.reset();
 function start(){
  const T=THREE, scene=new T.Scene(), renderer=new T.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  viewport.replaceChildren(renderer.domElement);
  scene.background=new T.Color(0x131416);
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  function canvas(w,h,fn){const c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);return c}
  function tex(c){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t}
  const env=tex(canvas(1024,512,(c,w,h)=>{
   c.fillStyle="#17181c";c.fillRect(0,0,w,h);
   const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#666974");g.addColorStop(.42,"#2d3038");g.addColorStop(.55,"#111217");g.addColorStop(1,"#08090c");c.fillStyle=g;c.fillRect(0,0,w,h);
   c.fillStyle="#f4f3eb";c.fillRect(60,85,255,24);c.fillRect(570,95,270,12);
   c.fillStyle="#a4b1c6";c.fillRect(405,130,25,110);c.fillRect(880,140,55,65);
  }));env.mapping=T.EquirectangularReflectionMapping;
  const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(env).texture;pm.dispose();env.dispose();
  scene.add(new T.HemisphereLight(0xe2e5ff,0x33251e,1.25));
  function dir(col,power,x,y,z,shadow=false){
   const l=new T.DirectionalLight(col,power);l.position.set(x,y,z);l.castShadow=shadow;
   if(shadow){l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:60});l.shadow.normalBias=.025;l.shadow.bias=-.0002}
   scene.add(l);
  }
  dir(0xfff3df,3.1,-5,13,8,true);dir(0xb5a1ff,2.2,9,8,-10);dir(0x85e8f4,.85,5,4,10);
  const floorTex=tex(canvas(256,256,(c,w,h)=>{
   c.fillStyle="#151722";c.fillRect(0,0,w,h);
   for(let y=0;y<256;y+=8)for(let x=0;x<256;x+=8){c.fillStyle="#33384b";c.beginPath();c.arc(x+2+(y%16?3:0),y+2,.8,0,Math.PI*2);c.fill()}
  }));floorTex.wrapS=floorTex.wrapT=T.RepeatWrapping;floorTex.repeat.set(55,55);
  const floor=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshStandardMaterial({map:floorTex,roughness:.9,metalness:.15}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.06;floor.receiveShadow=true;scene.add(floor);
  const metal=new T.MeshPhysicalMaterial({color:0x303238,metalness:.83,roughness:.23,clearcoat:.6,clearcoatRoughness:.2});
  const black=new T.MeshPhysicalMaterial({color:0x111216,metalness:.62,roughness:.26,clearcoat:.6});
  const chrome=new T.MeshStandardMaterial({color:0x9b9da3,metalness:.9,roughness:.22});
  const surface=new T.MeshPhysicalMaterial({color:0x28292d,metalness:.52,roughness:.26,clearcoat:.8,clearcoatRoughness:.18});
  const orange=new T.MeshStandardMaterial({color:0xff7750,emissive:0xff4a17,emissiveIntensity:1.25,metalness:.25,roughness:.26});
  const white=new T.MeshBasicMaterial({color:0xffd8bd});
  const glass=new T.MeshPhysicalMaterial({color:0xff873f,metalness:.08,roughness:.12,transparent:true,opacity:.20,side:T.DoubleSide,depthWrite:false,clearcoat:1});
  function rounded(w,h,r){
   const s=new T.Shape(),x=-w/2,y=-h/2;r=Math.min(r,w/2,h/2);
   s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
   s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);
   s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;
  }
  function add(parent,geo,mat,x,y,z){
   const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function slab(g,w,d,h,r,mat,x,y,z,bevel=.025){
   const geo=new T.ExtrudeGeometry(rounded(w,d,r),{depth:h,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,curveSegments:16});
   geo.rotateX(-Math.PI/2);return add(g,geo,mat,x,y,z);
  }
  function box(g,w,h,d,mat,x,y,z){return add(g,new T.BoxGeometry(w,h,d),mat,x,y,z)}
  const dotTex=tex(canvas(512,512,(c,w,h)=>{
   c.fillStyle="#252629";c.fillRect(0,0,w,h);
   for(let y=0;y<h;y+=5)for(let x=0;x<w;x+=5){
    const a=Math.max(0,1-Math.hypot((x-235)/310,(y-260)/310));
    c.fillStyle="rgba(255,205,176,"+(a*.95+.10)+")";c.beginPath();c.arc(x+(y%2?2:0),y,.95,0,Math.PI*2);c.fill();
   }
  }));dotTex.wrapS=dotTex.wrapT=T.RepeatWrapping;
  const dotted=new T.MeshPhysicalMaterial({map:dotTex,metalness:.52,roughness:.3,clearcoat:.65});
  function platform(g,x,z){
   slab(g,5.1,4.1,.28,.46,black,x,.02,z,.05);
   slab(g,5.08,4.08,.23,.45,metal,x,.32,z,.04);
   for(let n=0;n<7;n++)slab(g,5.12,4.12,.009,.46,n===0?white:orange,x,.54+n*.043,z,.002);
   slab(g,5.14,4.14,.13,.46,black,x,.84,z,.04);
   const inset=slab(g,4.89,3.89,.025,.40,dotted,x,.99,z,.014);
   const uv=inset.geometry.attributes.uv;
   for(let n=0;n<uv.count;n++)uv.setXY(n,uv.getX(n)/4.89+.5,uv.getY(n)/3.89+.5);
   uv.needsUpdate=true;
   box(g,.65,.016,.018,orange,x+.85,.26,z+2.10);
   box(g,.11,.016,.018,orange,x+.43,.26,z+2.10);
  }
  const input=new T.Group();scene.add(input);platform(input,-5.8,0);
  slab(input,2.8,1.65,.13,.25,metal,-5.8,1.04,.10);
  const output=new T.Group();scene.add(output);platform(output,9.4,0);
  slab(output,2.8,1.65,.13,.25,metal,9.4,1.04,.10);
  // Belts are individual steel slats, with polished guide rails.
  function belt(x1,x2){
   const g=new T.Group();scene.add(g);const mid=(x1+x2)/2,len=x2-x1;
   box(g,len,.20,1.34,black,mid,.70,0);
   box(g,len,.24,.075,chrome,mid,.83,-.69);box(g,len,.24,.075,chrome,mid,.83,.69);
   for(let x=x1+.10;x<x2;x+=.24)box(g,.218,.045,1.28,metal,x,.817,0);
  }
  belt(-3.28,.15);belt(4.0,6.86);
  const machine=new T.Group();machine.position.x=2.05;scene.add(machine);
  slab(machine,4.1,3.8,.26,.38,black,0,.03,0,.05);
  slab(machine,4.12,3.82,.11,.36,metal,0,.31,0,.04);
  // Open-ended chrome arches surround a translucent processing chamber.
  function arch(x){
   const s=new T.Shape();s.moveTo(-1.85,.39);s.lineTo(-1.85,1.78);
   s.quadraticCurveTo(-1.85,2.26,-1.38,2.26);s.lineTo(1.38,2.26);
   s.quadraticCurveTo(1.85,2.26,1.85,1.78);s.lineTo(1.85,.39);
   s.lineTo(1.62,.39);s.lineTo(1.62,1.76);s.quadraticCurveTo(1.62,2.02,1.36,2.02);
   s.lineTo(-1.36,2.02);s.quadraticCurveTo(-1.62,2.02,-1.62,1.76);s.lineTo(-1.62,.39);s.closePath();
   const geo=new T.ExtrudeGeometry(s,{depth:.29,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:16});
   geo.rotateY(Math.PI/2);add(machine,geo,chrome,x,0,0);
  }
  arch(-1.94);arch(1.64);
  const cover=box(machine,3.3,1.48,3.24,glass,0,1.24,0);cover.castShadow=false;
  const hotTex=tex(canvas(128,128,(c,w,h)=>{
   c.fillStyle="#ae5219";c.fillRect(0,0,w,h);
   for(let y=3;y<h;y+=5)for(let x=3;x<w;x+=5){c.fillStyle="#ffc16a";c.beginPath();c.arc(x,y,1.4,0,Math.PI*2);c.fill()}
  })); 
  const hot=new T.MeshStandardMaterial({map:hotTex,emissiveMap:hotTex,color:0xffb26d,emissive:0xff7a23,emissiveIntensity:1.15,metalness:.32,roughness:.28,transparent:true,opacity:.88});
  for(let x=-1.25;x<=1.25;x+=.62)for(let z=-1.10;z<=1.10;z+=.72){
   const h=.48+((Math.round((x+2)*10)+Math.round(z*10)+50)%4)*.15;
   box(machine,.47,h,.51,hot,x,.46+h/2,z);
   for(let n=0;n<3;n++)box(machine,.49,.012,.53,orange,x,.5+n*.14,z);
  }
  const glow=new T.PointLight(0xff6422,24,6,2);glow.position.set(2.05,1.45,0);scene.add(glow);
  slab(machine,3.3,2.8,.13,.32,black,0,2.24,0,.035);
  function panelTexture(i,grid=false,count=99){
   return tex(canvas(960,520,(c,w,h)=>{
    c.fillStyle="#090a0c";c.fillRect(0,0,w,h);
    const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#22242a");g.addColorStop(.48,"#090a0c");g.addColorStop(1,"#222329");c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle="#a4a5ad";c.fillRect(24,20,28,6);c.fillRect(60,20,16,6);
    c.fillRect(24,h-28,28,6);c.fillRect(60,h-28,16,6);
    function logo(n,x,y,w,h){const im=imgs[n];if(im.complete&&im.naturalWidth){const s=Math.min(w/im.naturalWidth,h/im.naturalHeight);c.drawImage(im,x+(w-im.naturalWidth*s)/2,y+(h-im.naturalHeight*s)/2,im.naturalWidth*s,im.naturalHeight*s)}}
    if(grid){
     P.forEach((p,n)=>{const x=180+(n%3)*205,y=72+Math.floor(n/3)*190;c.strokeStyle=p[3];c.lineWidth=4;c.beginPath();c.roundRect(x,y,150,148,21);c.stroke();logo(n,x+20,y+16,110,110)});
    }else{
     const p=P[i];c.fillStyle=p[3];c.font="600 25px Segoe UI";c.fillText("PROJECT / TECHNOLOGY",85,97);
     c.fillStyle="#f4f3fa";c.font="700 65px Segoe UI";c.fillText(count<p[5].length?"Building…":p[1],85,172);
     logo(i,680,65,155,130);
     p[5].forEach((t,n)=>{const x=85+(n%2)*405,y=225+Math.floor(n/2)*83;c.fillStyle="#24252b";c.fillRect(x,y,375,64);if(n>=count)return;c.fillStyle=p[3];c.fillRect(x,y,5,64);c.fillStyle="#eeeef4";c.font="500 30px Segoe UI";c.fillText(t,x+18,y+43)});
    }
   }));
  }
  function panel(parent,x,y,z,w,h,index,grid=false){
   const g=new T.Group();g.position.set(x,y,z);parent.add(g);
   const geo=new T.ExtrudeGeometry(rounded(w,h,.16),{depth:.12,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:16});
   add(g,geo,black,0,0,-.12);
   const mat=new T.MeshBasicMaterial({map:panelTexture(index,grid),toneMapped:false});
   const face=add(g,new T.PlaneGeometry(w-.09,h-.09),mat,0,0,.035);
   face.userData.grid=grid;return {g,face,grid};
  }
  const galleryPanel=panel(scene,-5.05,2.85,-1.6,3.55,2.05,0,true);
  const techPanel=panel(scene,2.45,3.25,-1.5,3.65,2.12,0,false);
  const finalPanel=panel(scene,9.6,2.85,-1.6,3.55,2.05,0,false);
  const machineTop=panel(scene,2.05,2.49,0,2.65,1.9,0,false);
  machineTop.g.rotation.x=-Math.PI/2;
  const sidePanel=panel(scene,2.05,1.07,1.99,1.72,1.05,0,false);sidePanel.g.rotation.x=-.23;
  const tile=new T.Group();scene.add(tile);
  let tileFace=null;
  const tileMats=P.map(p=>new T.MeshStandardMaterial({color:p[3],emissive:p[3],emissiveIntensity:.35,metalness:.45,roughness:.28}));
  const bodyMat=surface.clone();
  slab(tile,.89,.89,.27,.18,bodyMat,0,0,0,.035);
  const tileEdge=slab(tile,.90,.90,.018,.18,tileMats[0],0,.27,0,.006);
  const capMat=surface.clone();
  const tileCap=slab(tile,.87,.87,.11,.17,capMat,0,.30,0,.025);
  tileFace=add(tile,new T.PlaneGeometry(.68,.68),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),0,.445,0);tileFace.rotation.x=-Math.PI/2;
  function iconTex(i){return tex(canvas(256,256,(c,w,h)=>{const im=imgs[i];if(im.complete&&im.naturalWidth){const s=Math.min(220/im.naturalWidth,220/im.naturalHeight);c.drawImage(im,(w-im.naturalWidth*s)/2,(h-im.naturalHeight*s)/2,im.naturalWidth*s,im.naturalHeight*s)}}))}
  const tileMaps=P.map((p,i)=>iconTex(i));
  const floating=new T.Group();scene.add(floating);
  const floatTiles=P.map((p,i)=>{
   const g=new T.Group();floating.add(g);
   g.position.set(-6.45+(i%3)*.94,2.68-Math.floor(i/3)*.92,-1.55);
   const rim=new T.ExtrudeGeometry(rounded(.73,.73,.15),{depth:.12,bevelEnabled:true,bevelSize:.022,bevelThickness:.022,bevelSegments:3,curveSegments:12});
   add(g,rim,tileMats[i],0,0,-.12);
   const face=new T.Mesh(new T.PlaneGeometry(.66,.66),new T.MeshPhysicalMaterial({color:0x16171e,metalness:.45,roughness:.22,clearcoat:1}));
   face.position.z=.026;g.add(face);
   const logo=new T.Mesh(new T.PlaneGeometry(.55,.55),new T.MeshBasicMaterial({map:tileMaps[i],transparent:true,depthWrite:false,toneMapped:false}));
   logo.position.z=.031;g.add(logo);
   const backFace=new T.Mesh(new T.PlaneGeometry(.66,.66),face.material);
   backFace.position.z=-.145;backFace.rotation.y=Math.PI;g.add(backFace);
   const backLogo=new T.Mesh(new T.PlaneGeometry(.55,.55),logo.material);
   backLogo.position.z=-.151;backLogo.rotation.y=Math.PI;g.add(backLogo);
   g.traverse(o=>{if(o.isMesh)o.userData.project=i});return {g,logo,y:g.position.y};
  });
  const upload=document.createElement("canvas");upload.className="upload-effects";stage.append(upload);
  const pen=upload.getContext("2d");
  function uploadEffect(amount,project){
   const rect=stage.getBoundingClientRect(),badge=$("github-link").getBoundingClientRect(),dpr=Math.min(devicePixelRatio,2);
   const w=Math.round(rect.width*dpr),h=Math.round(rect.height*dpr);
   if(upload.width!==w||upload.height!==h){upload.width=w;upload.height=h}
   pen.setTransform(dpr,0,0,dpr,0,0);pen.clearRect(0,0,rect.width,rect.height);
   if(amount<=0||amount>=1||project<0)return;
   const src=V(2.05,2.6,0).project(camera);
   const x0=(src.x+1)*rect.width/2,y0=(1-src.y)*rect.height/2;
   const x1=badge.left+badge.width/2-rect.left,y1=badge.bottom-rect.top;
   const tint=P[project][3];
   pen.save();pen.globalCompositeOperation="lighter";pen.shadowColor=tint;pen.shadowBlur=12;
   for(let n=0;n<44;n++){
    const t=(amount*1.7-n/75);if(t<=0||t>=1)continue;
    const s=t*t*(3-2*t),arc=Math.sin(Math.PI*s);
    const x=x0+(x1-x0)*s+Math.sin(n*2.4)*arc*28;
    const y=y0+(y1-y0)*s-arc*55+Math.cos(n*1.7)*arc*15;
    pen.globalAlpha=Math.sin(Math.PI*t)*.85;pen.fillStyle=tint;
    const r=2+(n%3)*1.3;pen.fillRect(x-r/2,y-r/2,r,r);
   }
   pen.restore();
  }
  const ingredients=new T.Group();scene.add(ingredients);
  const chipMat=new T.MeshStandardMaterial({color:0x71370f,emissive:0xff6b18,emissiveIntensity:.65,metalness:.5,roughness:.3});
  let chips=[];
  function makeChips(i){
   for(const o of ingredients.children.slice()){
    o.traverse(m=>{m.geometry?.dispose();if(m.userData.label){m.material.map?.dispose();m.material.dispose()}});ingredients.remove(o);
   }
   chips=P[i][5].map((name,n)=>{
    const g=new T.Group();ingredients.add(g);
    box(g,.73,.27,.13,chipMat,0,0,0);
    const label=new T.Mesh(new T.PlaneGeometry(.68,.22),new T.MeshBasicMaterial({map:tex(canvas(320,100,(c,w,h)=>{
     c.fillStyle="#24150e";c.fillRect(0,0,w,h);c.fillStyle="#ffaf66";c.font="600 32px Segoe UI";c.textAlign="center";c.textBaseline="middle";c.fillText(name,w/2,h/2,300);
    })),toneMapped:false}));
    label.position.z=.075;label.userData.label=true;g.add(label);return g;
   });
  }
  function setMap(obj,map){obj.face.material.map?.dispose();obj.face.material.map=map;obj.face.material.needsUpdate=true}
  function refresh(i){
   setMap(galleryPanel,panelTexture(0,true));
   if(selected>=0){for(const p of [techPanel,machineTop,sidePanel,finalPanel])setMap(p,panelTexture(selected))}
   tileMaps[i]?.dispose();tileMaps[i]=iconTex(i);
   floatTiles[i].logo.material.map=tileMaps[i];floatTiles[i].logo.material.needsUpdate=true;
   if(i===(selected<0?0:selected)){tileFace.material.map=tileMaps[i];tileFace.material.needsUpdate=true}
  }
  imgs.forEach((im,i)=>{if(im.complete&&im.naturalWidth)refresh(i);else im.addEventListener("load",()=>refresh(i),{once:true})});
  const ray=new T.Raycaster(),mouse=new T.Vector2();
  const camera=new T.OrthographicCamera(-8,8,5,-5,.1,100);
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let W=1,H=1,goal=-1,phase=0,begin=0,focus=V(-3.45,1.5,0),lastCount=-1;
  let playing=false,playFrom=0,playTo=0,playDuration=1,zoomLevel=1;
  const pan=V(0,0,0);
  function size(){
   W=Math.max(1,viewport.clientWidth);H=Math.max(1,viewport.clientHeight);renderer.setSize(W,H,false);projection();
  }
  function projection(){
   const a=W/H,span=Math.max(6.7,11.4/a);
   camera.left=-span*a/2;camera.right=span*a/2;camera.top=span/2;camera.bottom=-span/2;camera.updateProjectionMatrix();
  }
  function select(i){
   reset();
   if(i>=0&&i!==goal){goal=i;phase=0;lastCount=-1}
   if(i>=0){
    makeChips(i);
    tileFace.material.map=tileMaps[i];tileFace.material.needsUpdate=true;
    setMap(finalPanel,panelTexture(i));
   }
   animateTo(i<0?0:1);
  }
  function animateTo(destination){
   playFrom=phase;playTo=destination;begin=performance.now();
   playDuration=Math.max(700,15000*Math.abs(playTo-playFrom));
   playing=!reduced.matches&&Math.abs(playTo-playFrom)>.0001;
   if(!playing)phase=destination;
  }
  function seek(value){playing=false;phase=Math.max(0,Math.min(1,value))}
  function toggle(){if(playing){playing=false;return}if(phase>=.999)phase=0;animateTo(1)}
  function reset(){zoomLevel=1;camera.zoom=1;camera.updateProjectionMatrix();pan.set(0,0,0)}
  function zoom(f){zoomLevel=Math.max(.65,Math.min(2.5,zoomLevel*f));camera.zoom=zoomLevel;camera.updateProjectionMatrix()}
  function replay(){if(selected<0){choose(goal<0?0:goal);return}reset();phase=0;animateTo(1)}
  renderer.domElement.addEventListener("click",e=>{
   if(dragged)return;
   const r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);
   if(selected>=0&&ray.intersectObject(input,true).length){choose(-1);return}
   const floatingHit=ray.intersectObject(floating,true)[0];
   if(floatingHit&&floatingHit.object.userData.project!==undefined){choose(floatingHit.object.userData.project);return}
  });
  let pointer=null,dragged=false;
  const surfaceCanvas=renderer.domElement;
  surfaceCanvas.style.cursor="grab";
  surfaceCanvas.addEventListener("pointerdown",e=>{
   if(e.button!==0)return;
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY};dragged=false;
   surfaceCanvas.setPointerCapture(e.pointerId);
  });
  surfaceCanvas.addEventListener("pointermove",e=>{
   if(!pointer||pointer.id!==e.pointerId)return;
   if(Math.hypot(e.clientX-pointer.sx,e.clientY-pointer.sy)>4)dragged=true;
   if(dragged){
    const scale=(camera.top-camera.bottom)/(H*zoomLevel);
    const right=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,0);
    const up=new T.Vector3().setFromMatrixColumn(camera.matrixWorld,1);
    pan.addScaledVector(right,-(e.clientX-pointer.x)*scale).addScaledVector(up,(e.clientY-pointer.y)*scale);
    surfaceCanvas.style.cursor="grabbing";
   }
   pointer.x=e.clientX;pointer.y=e.clientY;
  });
  function release(){pointer=null;surfaceCanvas.style.cursor="grab"}
  surfaceCanvas.addEventListener("pointerup",release);surfaceCanvas.addEventListener("pointercancel",release);
  surfaceCanvas.addEventListener("wheel",e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))},{passive:false});
  surfaceCanvas.addEventListener("dblclick",reset);
  addEventListener("keydown",e=>{
   if(e.target instanceof HTMLInputElement||e.target instanceof HTMLButtonElement)return;
   if(e.key==="ArrowLeft"){e.preventDefault();if(selected>=0)choose(-1);else seek(0)}
   if(e.key==="ArrowRight"){e.preventDefault();if(selected<0)choose(0);else animateTo(1)}
  });
  function frame(now){
   const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(x*6-15)+10)};
   if(playing){
    const t=Math.min(1,Math.max(0,(now-begin)/playDuration));
    phase=playFrom+(playTo-playFrom)*t;
    if(t>=1){playing=false;reset()}
   }
   const enter=ease((phase-.08)/.32),build=ease((phase-.40)/.27),exit=ease((phase-.80)/.19);
   const x=phase<.80?-5.8+7.85*enter:2.05+7.35*exit;
   const y=1.22-.40*Math.sin(Math.PI*enter)-.40*Math.sin(Math.PI*exit);
   tile.visible=true;tile.position.set(x,y,0);
   tileFace.visible=phase>=.67;tileEdge.material=phase>=.67&&goal>=0?tileMats[goal]:black;
   capMat.color.set(0x28292d);
   if(goal>=0)capMat.color.lerp(new T.Color(P[goal][3]),ease((phase-.63)/.08));
   bodyMat.color.copy(capMat.color);
   tile.rotation.y=0;
   const count=goal<0?0:Math.min(P[goal][5].length,Math.floor(build*P[goal][5].length+.001));
   ingredients.visible=goal>=0&&phase>=.38&&phase<.70;
   if(goal>=0)chips.forEach((chip,n)=>{
    const local=ease((phase-.38-n*.025)/.22);
    chip.position.set(.45+local*1.6,1.08+n*.17,1.66);
    chip.scale.setScalar(Math.max(.001,Math.sin(Math.PI*local)));
   });
   if(goal>=0&&count!==lastCount){
    lastCount=count;
    for(const p of [techPanel,machineTop,sidePanel])setMap(p,panelTexture(goal,false,count));
   }
   techPanel.g.visible=goal>=0&&phase>=.30&&phase<.78;
   sidePanel.g.visible=techPanel.g.visible;
   finalPanel.g.visible=goal>=0&&phase>=.78;
   galleryPanel.g.visible=false;floating.visible=true;machineTop.g.visible=goal>=0&&phase>=.30;
   floatTiles.forEach(({g,y},i)=>{
    g.position.y=y+(reduced.matches?0:Math.sin(now*.0014+i*.85)*.065);
    g.rotation.y=reduced.matches?0:now*.00072+i*.85;
   });
   const enterPanel=ease((phase-.27)/.08),leavePanel=1-ease((phase-.72)/.09);
   for(const p of [techPanel,sidePanel])p.g.scale.setScalar(Math.max(.001,enterPanel*leavePanel));
   machineTop.g.scale.setScalar(Math.max(.001,enterPanel));
   finalPanel.g.scale.setScalar(Math.max(.001,ease((phase-.77)/.10)));
   hot.emissiveIntensity=1.15+build*(1-exit)*(.5+.35*Math.sin(now*.008));
   glow.intensity=24+build*(1-exit)*18;
   // Track the actual conveyor box, keeping the starting platform in view
   // before moving the camera to the center of the finished app platform.
   const lead=2.35*(1-enter);
   focus.set(x+lead,1.5+.1*enter,0);
   const dir=V(9,11,16),look=focus.clone().add(pan);
   camera.position.copy(look).add(dir);camera.lookAt(look);camera.updateMatrixWorld();
   renderer.render(scene,camera);requestAnimationFrame(frame);
   uploadEffect(reduced.matches?0:ease((phase-.66)/.16),goal);
  }
  new ResizeObserver(size).observe(viewport);size();requestAnimationFrame(frame);
  return {select,replay,seek,toggle,zoom,reset};
 }
 try{engine=start()}catch(e){console.warn(e);viewport.textContent="WebGL is required for the 3D scene. Use the project buttons below to explore."}
 choose(read(),false);
})();
