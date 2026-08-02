import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const data = window.THREE_ATLAS;
if (!data) throw new Error("Three.js catalog data did not load.");

const $ = (selector) => document.querySelector(selector);
const esc = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[character]);
const state = { selected:data.specimens[0], paused:matchMedia("(prefers-reduced-motion: reduce)").matches, wireframe:false, category:"all", query:"" };
let scene, camera, renderer, controls, activeGroup, activeUpdate = () => {}, keyLight, animationFrame, lastTime = 0, elapsed = 0;

function material(color = 0x69f5c6, options = {}) {
  return new THREE.MeshStandardMaterial({color, roughness:.3, metalness:.15, ...options});
}
function mesh(geometry, color, options) {
  const item = new THREE.Mesh(geometry, material(color, options));
  item.castShadow = true; item.receiveShadow = true;
  return item;
}
function seeded(index) {
  const value = Math.sin(index * 91.173 + 4.71) * 43758.5453;
  return value - Math.floor(value);
}
function standardSpin(group, speed = .34) {
  return (time, delta) => { group.rotation.y += delta * speed; group.rotation.x = Math.sin(time * .45) * .13; };
}
function createMobius() {
  const positions = [], indices = [], segments = 128, strips = 18;
  for (let i=0;i<=segments;i++) for (let j=0;j<=strips;j++) {
    const u = i / segments * Math.PI * 2, v = (j / strips - .5) * 1.05;
    positions.push((1.65 + v*Math.cos(u/2))*Math.cos(u), v*Math.sin(u/2), (1.65 + v*Math.cos(u/2))*Math.sin(u));
  }
  for (let i=0;i<segments;i++) for (let j=0;j<strips;j++) {
    const a=i*(strips+1)+j,b=a+strips+1; indices.push(a,b,a+1,b,b+1,a+1);
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));geometry.setIndex(indices);geometry.computeVertexNormals();
  return geometry;
}
function objectFactory(key) {
  const group = new THREE.Group(); let update = standardSpin(group); let object;
  const add = (item) => { group.add(item); return item; };
  if (key === "box") add(mesh(new THREE.BoxGeometry(2.3,2.3,2.3,5,5,5),0x69f5c6));
  else if (key === "sphere") add(mesh(new THREE.SphereGeometry(1.55,64,40),0x9d7cff,{roughness:.12,metalness:.45}));
  else if (key === "torus") add(mesh(new THREE.TorusGeometry(1.45,.5,32,100),0xffd166));
  else if (key === "torus-knot") add(mesh(new THREE.TorusKnotGeometry(1.25,.38,180,24,2,3),0xff6b8b,{roughness:.2,metalness:.3}));
  else if (key === "icosahedron") add(mesh(new THREE.IcosahedronGeometry(1.65,1),0x69f5c6,{flatShading:true,roughness:.55}));
  else if (key === "dodecahedron") add(mesh(new THREE.DodecahedronGeometry(1.65,0),0x9d7cff,{flatShading:true,metalness:.38}));
  else if (key === "capsule") { object=add(mesh(new THREE.CapsuleGeometry(.85,1.7,10,24),0xffd166)); update=(time,delta)=>{group.rotation.y+=delta*.32;object.position.y=Math.abs(Math.sin(time*1.35))*.75;object.rotation.z=Math.sin(time)*.15;}; }
  else if (key === "cone") { object=add(mesh(new THREE.ConeGeometry(1.45,2.8,48),0xff6b8b)); object.rotation.z=.25; }
  else if (key === "cylinder") { object=add(mesh(new THREE.CylinderGeometry(1.2,1.2,2.7,64),0x69f5c6)); update=(time,delta)=>{group.rotation.z+=delta*.18;group.rotation.y-=delta*.4;}; }
  else if (key === "lathe") { const points=[];for(let i=0;i<18;i++){const y=(i-9)*.16;points.push(new THREE.Vector2(.75+.28*Math.sin(i*.55)+Math.abs(y)*.14,y));} add(mesh(new THREE.LatheGeometry(points,64),0x9d7cff,{roughness:.2,metalness:.32})); }
  else if (key === "extrude") { const shape=new THREE.Shape();shape.moveTo(-1.2,-.7);shape.lineTo(.1,-.7);shape.lineTo(1.2,0);shape.lineTo(.1,.7);shape.lineTo(-1.2,.7);shape.lineTo(-.55,0);shape.closePath();object=add(mesh(new THREE.ExtrudeGeometry(shape,{depth:.65,bevelEnabled:true,bevelSize:.14,bevelThickness:.14,bevelSegments:5}),0xffd166));object.geometry.center(); }
  else if (key === "tube") { const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-1.7,-.8,0),new THREE.Vector3(-.7,1.1,.7),new THREE.Vector3(.6,-.6,1),new THREE.Vector3(1.7,.8,0),new THREE.Vector3(.5,.4,-1),new THREE.Vector3(-1.7,-.8,0)],true);add(mesh(new THREE.TubeGeometry(curve,150,.22,16,true),0xff6b8b,{metalness:.35})); }
  else if (key === "instances") { const count=64, geo=new THREE.BoxGeometry(.28,.28,.28), mat=material(0x69f5c6,{roughness:.4}), inst=new THREE.InstancedMesh(geo,mat,count), dummy=new THREE.Object3D();for(let i=0;i<count;i++){const a=i*.72,r=.6+(i%8)*.18;dummy.position.set(Math.cos(a)*r,(i%8-3.5)*.28,Math.sin(a)*r);dummy.rotation.set(a*.2,a,0);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);}inst.castShadow=true;add(inst);update=(time,delta)=>{group.rotation.y+=delta*.2;group.rotation.z=Math.sin(time*.3)*.18;}; }
  else if (key === "particles" || key === "galaxy") { const count=key==="galaxy"?2600:1400, positions=new Float32Array(count*3),colors=new Float32Array(count*3),c1=new THREE.Color(0x69f5c6),c2=new THREE.Color(0x9d7cff);for(let i=0;i<count;i++){const t=seeded(i),a=key==="galaxy"?t*Math.PI*12:seeded(i+3)*Math.PI*2,r=key==="galaxy"?t*2.5:1.2+seeded(i+8)*1.25;const y=key==="galaxy"?(seeded(i+21)-.5)*.35:(seeded(i+21)-.5)*2.6;positions.set([Math.cos(a)*r,y,Math.sin(a)*r],i*3);const c=c1.clone().lerp(c2,seeded(i+10));colors.set([c.r,c.g,c.b],i*3);}const geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.BufferAttribute(positions,3));geo.setAttribute("color",new THREE.BufferAttribute(colors,3));object=new THREE.Points(geo,new THREE.PointsMaterial({size:key==="galaxy"?.035:.045,vertexColors:true,transparent:true,opacity:.92,blending:THREE.AdditiveBlending,depthWrite:false}));add(object);update=(time,delta)=>{group.rotation.y+=delta*(key==="galaxy"?.08:.18);object.scale.setScalar(key==="particles"?1+Math.sin(time*1.4)*.08:1);}; }
  else if (key === "lattice") { for(let i=0;i<4;i++){const geo=new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.75+i*.36,1));const line=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:i%2?0x9d7cff:0x69f5c6,transparent:true,opacity:.75}));group.add(line);} }
  else if (key === "wave") { const geo=new THREE.PlaneGeometry(4.2,4.2,55,55);geo.rotateX(-Math.PI/2);const base=geo.attributes.position.array.slice();object=add(mesh(geo,0x69f5c6,{roughness:.42,side:THREE.DoubleSide}));update=(time)=>{const pos=geo.attributes.position;for(let i=0;i<pos.count;i++){const x=base[i*3],z=base[i*3+2];pos.setY(i,Math.sin(x*2.4+time*1.6)*.18+Math.cos(z*2.1-time)*.13);}pos.needsUpdate=true;geo.computeVertexNormals();}; }
  else if (key === "helix") { for(let strand=0;strand<2;strand++){const pts=[];for(let i=0;i<240;i++){const t=i/239*Math.PI*6+strand*Math.PI;pts.push(new THREE.Vector3(Math.cos(t)*.9,(i/239-.5)*3.6,Math.sin(t)*.9));}group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:strand?0x9d7cff:0x69f5c6})));}group.rotation.z=Math.PI/2; }
  else if (key === "mobius") add(mesh(createMobius(),0xffd166,{side:THREE.DoubleSide,roughness:.38}));
  else if (key === "glass") { object=add(new THREE.Mesh(new THREE.TorusKnotGeometry(1.15,.42,180,32),new THREE.MeshPhysicalMaterial({color:0xbefceb,roughness:.05,metalness:0,transmission:.72,thickness:1.3,ior:1.45,clearcoat:1,clearcoatRoughness:.08,transparent:true,opacity:.93})));object.castShadow=true; }
  else if (key === "toon") { const colors=[0x69f5c6,0x9d7cff,0xffd166];[[new THREE.SphereGeometry(.78,32,20),-1,0],[new THREE.ConeGeometry(.7,1.6,32),.8,.65],[new THREE.TorusGeometry(.7,.22,16,48),.7,-.8]].forEach(([geo,x,y],i)=>{const m=new THREE.Mesh(geo,new THREE.MeshToonMaterial({color:colors[i]}));m.position.set(x,y,0);m.castShadow=true;add(m);}); }
  else if (key === "orbits") { const sun=add(mesh(new THREE.SphereGeometry(.62,32,20),0xffd166,{emissive:0x6d3c00,emissiveIntensity:.4}));const pivot=new THREE.Group(),planet=mesh(new THREE.SphereGeometry(.34,28,18),0x69f5c6);planet.position.x=1.7;pivot.add(planet);group.add(pivot);const moonPivot=new THREE.Group();moonPivot.position.copy(planet.position);const moon=mesh(new THREE.SphereGeometry(.13,20,12),0x9d7cff);moon.position.x=.55;moonPivot.add(moon);pivot.add(moonPivot);update=(time)=>{pivot.rotation.y=time*.75;moonPivot.rotation.y=time*2.5;sun.rotation.y=time*.25;}; }
  else if (key === "rings") { for(let i=0;i<4;i++){const ring=mesh(new THREE.TorusGeometry(1.15+i*.22,.095,18,90),[0x69f5c6,0x9d7cff,0xffd166,0xff6b8b][i],{metalness:.35});ring.rotation.set(i*.6,i*.5,0);add(ring);}update=(time)=>group.children.forEach((ring,i)=>{ring.rotation.x=time*(.18+i*.06)+i;ring.rotation.y=time*(.26-i*.025);}); }
  else if (key === "polyhedra") { const geos=[new THREE.TetrahedronGeometry(.75),new THREE.OctahedronGeometry(.72),new THREE.IcosahedronGeometry(.68,0)];geos.forEach((geo,i)=>{const item=mesh(geo,[0xff6b8b,0x69f5c6,0x9d7cff][i],{flatShading:true});item.position.y=(i-1)*1.35;item.rotation.z=i*.35;add(item);});update=(time)=>group.children.forEach((item,i)=>{item.rotation.x=time*(.35+i*.12);item.rotation.y=time*(.25+i*.09);}); }
  return {group,update};
}

function disposeGroup(group) {
  group.traverse((item) => { item.geometry?.dispose(); const materials=Array.isArray(item.material)?item.material:[item.material];materials.filter(Boolean).forEach((entry)=>entry.dispose()); });
  scene.remove(group);
}
function applyWireframe() {
  activeGroup?.traverse((item)=>{const materials=Array.isArray(item.material)?item.material:[item.material];materials.filter(Boolean).forEach((entry)=>{if("wireframe" in entry)entry.wireframe=state.wireframe;});});
}
function selectSpecimen(item) {
  state.selected=item;
  if (activeGroup) disposeGroup(activeGroup);
  const built=objectFactory(item.key);activeGroup=built.group;activeUpdate=built.update;scene?.add(activeGroup);applyWireframe();
  $("#three-stage-index").textContent=`${String(item.index).padStart(2,"0")} / ${data.specimens.length}`;
  $("#three-stage-category").textContent=item.category;$("#three-stage-title").textContent=item.title;$("#three-stage-description").textContent=item.description;$("#three-stage-api").textContent=item.api;$("#three-recipe-code").textContent=item.recipe;$("#three-docs-link").href=item.docsUrl;
  document.querySelectorAll(".three-specimen-card").forEach((card)=>{const active=card.dataset.key===item.key;card.classList.toggle("active",active);card.setAttribute("aria-pressed",String(active));});
}
function renderSpecimens() {
  $("#three-specimen-grid").innerHTML=data.specimens.map((item)=>`<button class="three-specimen-card ${item===state.selected?"active":""}" type="button" data-key="${esc(item.key)}" aria-pressed="${item===state.selected}"><span>${String(item.index).padStart(2,"0")} · ${esc(item.category)}</span><strong>${esc(item.title)}</strong><code>${esc(item.api)}</code></button>`).join("");
}
function renderLibraryFilters() {
  const categories=["all",...new Set(data.codeLibraries.map((item)=>item.category))];
  $("#three-library-filters").innerHTML=categories.map((category)=>`<button type="button" data-library-category="${esc(category)}" class="${state.category===category?"active":""}">${esc(category)}${category==="all"?` · ${data.codeLibraries.length}`:""}</button>`).join("");
}
function renderLibraries() {
  const query=state.query.trim().toLowerCase();const items=data.codeLibraries.filter((item)=>(state.category==="all"||item.category===state.category)&&(!query||[item.name,item.repo,item.category,item.description,item.license].join(" ").toLowerCase().includes(query)));
  $("#three-library-count").textContent=`${items.length} of ${data.codeLibraries.length} libraries`;
  $("#three-library-grid").innerHTML=items.map((item)=>`<article class="three-library-card"><div class="card-meta"><span>${esc(item.category)}</span><span>${esc(item.license)}</span></div><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p><code>${esc(item.install)}</code><div class="three-card-actions"><button type="button" data-copy="${esc(item.install)}">Copy setup</button><button type="button" data-copy="${esc(item.reusePrompt)}">Copy prompt</button><a href="${esc(item.url)}" target="_blank" rel="noreferrer">GitHub ↗</a></div></article>`).join("");
  renderLibraryFilters();
}
function renderAssets() {
  $("#three-asset-grid").innerHTML=data.assetLibraries.map((item)=>`<article class="three-asset-card"><span class="asset-number">${String(item.index).padStart(2,"0")}</span><div><span class="three-license">${esc(item.license)}</span><h3>${esc(item.name)}</h3><strong>${esc(item.category)}</strong><p>${esc(item.description)}</p></div><div class="three-card-actions"><button type="button" data-copy="${esc(item.reusePrompt)}">Copy research prompt</button><a href="${esc(item.url)}" target="_blank" rel="noreferrer">Browse assets ↗</a></div></article>`).join("");
}
async function copyText(value) {
  try { await navigator.clipboard.writeText(value); } catch { const area=document.createElement("textarea");area.value=value;document.body.append(area);area.select();document.execCommand("copy");area.remove(); }
  const toast=$("#three-toast");toast.textContent="Copied to clipboard";toast.classList.add("show");clearTimeout(copyText.timer);copyText.timer=setTimeout(()=>toast.classList.remove("show"),1600);
}
function initScene() {
  const host=$("#three-canvas");
  try {
    scene=new THREE.Scene();scene.background=new THREE.Color(0x080d10);scene.fog=new THREE.Fog(0x080d10,7,13);
    camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(4.8,3.25,5.5);
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;host.prepend(renderer.domElement);
    controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=3;controls.maxDistance=12;controls.target.set(0,.15,0);controls.update();
    scene.add(new THREE.HemisphereLight(0xc9fff0,0x24302d,1.35));keyLight=new THREE.DirectionalLight(0xffffff,3.2);keyLight.position.set(3.5,5,4);keyLight.castShadow=true;keyLight.shadow.mapSize.set(1024,1024);Object.assign(keyLight.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:15});keyLight.shadow.bias=-.0006;scene.add(keyLight);const rim=new THREE.DirectionalLight(0x9d7cff,1.4);rim.position.set(-4,2,-3);scene.add(rim);
    const floor=new THREE.Mesh(new THREE.CircleGeometry(6,80),new THREE.MeshStandardMaterial({color:0x111b1a,roughness:.84,metalness:.02}));floor.rotation.x=-Math.PI/2;floor.position.y=-2;floor.receiveShadow=true;scene.add(floor);const grid=new THREE.GridHelper(12,24,0x315d50,0x1b2825);grid.position.y=-1.99;scene.add(grid);
    const resize=()=>{const rect=host.getBoundingClientRect();camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();renderer.setSize(rect.width,rect.height,false);};new ResizeObserver(resize).observe(host);resize();selectSpecimen(state.selected);host.classList.add("ready");
    const loop=(now)=>{const delta=Math.min((now-lastTime)/1000,.05)||0;lastTime=now;if(!state.paused){elapsed+=delta;activeUpdate(elapsed,delta);}controls.update();renderer.render(scene,camera);animationFrame=requestAnimationFrame(loop);};animationFrame=requestAnimationFrame(loop);
  } catch (error) { console.error(error);$("#three-fallback").hidden=false;$("#three-fallback").textContent=`WebGL could not start: ${error.message}`;host.classList.add("ready"); }
}

renderSpecimens();renderLibraries();renderAssets();
$("#three-stat-code").textContent=data.codeLibraries.length;$("#three-stat-assets").textContent=data.assetLibraries.length;
document.addEventListener("click",(event)=>{const specimen=event.target.closest("[data-key]");if(specimen){selectSpecimen(data.specimens.find((item)=>item.key===specimen.dataset.key));return;}const filter=event.target.closest("[data-library-category]");if(filter){state.category=filter.dataset.libraryCategory;renderLibraries();return;}const copy=event.target.closest("[data-copy]");if(copy)copyText(copy.dataset.copy);});
$("#three-library-search").addEventListener("input",(event)=>{state.query=event.target.value;renderLibraries();});
$("#three-pause").addEventListener("click",(event)=>{state.paused=!state.paused;event.currentTarget.setAttribute("aria-pressed",String(state.paused));event.currentTarget.textContent=state.paused?"▶ Play":"Ⅱ Pause";});
if(state.paused){$("#three-pause").setAttribute("aria-pressed","true");$("#three-pause").textContent="▶ Play";}
$("#three-wireframe").addEventListener("click",(event)=>{state.wireframe=!state.wireframe;event.currentTarget.setAttribute("aria-pressed",String(state.wireframe));applyWireframe();});
$("#three-reset").addEventListener("click",()=>{camera?.position.set(4.8,3.25,5.5);controls?.target.set(0,.15,0);controls?.update();});
$("#three-light").addEventListener("input",(event)=>{if(keyLight)keyLight.intensity=3.2*Number(event.target.value);});
$("#three-copy-recipe").addEventListener("click",()=>copyText(state.selected.recipe));$("#three-copy-prompt").addEventListener("click",()=>copyText(state.selected.reusePrompt));
initScene();
window.addEventListener("pagehide",()=>{cancelAnimationFrame(animationFrame);controls?.dispose();renderer?.dispose();});
