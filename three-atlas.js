import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const data = window.THREE_ATLAS;
if (!data) throw new Error("Three.js catalog data did not load.");

const $ = (selector) => document.querySelector(selector);
const esc = (value = "") => String(value).replace(/[&<>'"]/g, (character) => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[character]);
const fmtStars = (value) => value >= 1000 ? `${(value / 1000).toFixed(1).replace(".0", "")}K` : String(value || "");
const state = { selected:data.specimens[0], paused:matchMedia("(prefers-reduced-motion: reduce)").matches, wireframe:false, category:"all", query:"", specimenCategory:"all", assetCategory:"all" };
const thumbnailCache = new Map();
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
function gamePart(group, geometry, color, position = [0,0,0], scale = [1,1,1], rotation = [0,0,0], options = {}) {
  const item = mesh(geometry, color, options);
  item.position.set(...position); item.scale.set(...scale); item.rotation.set(...rotation); group.add(item);
  return item;
}
function makeTree(size = 1, foliage = 0x4fc47a) {
  const tree = new THREE.Group();
  gamePart(tree,new THREE.CylinderGeometry(.17,.22,1.2,8),0x8b5a3c,[0,-1.36,0]);
  [[-.62,1.05,.92],[-.02,.86,.78],[.52,.67,.62]].forEach(([y,r,h],index)=>gamePart(tree,new THREE.ConeGeometry(r,h*1.9,9),index===1?0x3ba968:foliage,[0,y,0]));
  tree.scale.setScalar(size); return tree;
}
function makeHouse(scale = 1, wall = 0xf0c98e, roof = 0xbc5548) {
  const house = new THREE.Group();
  gamePart(house,new THREE.BoxGeometry(2.25,1.8,1.8),wall,[0,-1.06,0]);
  gamePart(house,new THREE.ConeGeometry(1.7,1.35,4),roof,[0,.42,0],[1,1,.78],[0,Math.PI/4,0],{roughness:.58});
  gamePart(house,new THREE.BoxGeometry(.46,.95,.08),0x5b382d,[0,-1.42,.94]);
  [-.7,.7].forEach((x)=>gamePart(house,new THREE.BoxGeometry(.38,.38,.09),0x9bd9e8,[x,-.82,.95], [1,1,1], [0,0,0], {emissive:0x214a57,emissiveIntensity:.22}));
  gamePart(house,new THREE.BoxGeometry(.3,1.1,.3),0x805044,[.68,.67,-.28]);
  house.scale.setScalar(scale); return house;
}
function makeRocks(count = 5, spread = 1.4) {
  const rocks = new THREE.Group();
  for(let i=0;i<count;i++){const rock=mesh(new THREE.DodecahedronGeometry(.34+seeded(i+5)*.34,0),i%2?0x77817c:0x98a39c,{flatShading:true,roughness:.82});rock.position.set((seeded(i+13)-.5)*spread*2,-1.7+seeded(i+27)*.18,(seeded(i+31)-.5)*spread*1.5);rock.scale.y=.65+seeded(i+9)*.55;rock.rotation.set(seeded(i)*2,seeded(i+2)*2,seeded(i+4));rocks.add(rock);}return rocks;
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
  else if (key === "cottage") { group.add(makeHouse(1)); update=standardSpin(group,.14); }
  else if (key === "pine-tree") { group.add(makeTree(1.08)); update=standardSpin(group,.12); }
  else if (key === "forest") { [[-1.35,0,.35,.72],[0,0,0,1],[1.25,0,.5,.78],[-.7,0,-1.05,.58],[.9,0,-1.05,.62]].forEach(([x,y,z,s],i)=>{const tree=makeTree(s,i%2?0x58bd72:0x397f52);tree.position.set(x,y,z);group.add(tree);});group.add(makeRocks(5,1.65));update=standardSpin(group,.08); }
  else if (key === "village") { [[-1.15,0,.45,.58,0],[.85,0,.7,.52,-.7],[.35,0,-1.05,.48,.5]].forEach(([x,y,z,s,r],i)=>{const house=makeHouse(s,[0xe8b981,0xd5e5c2,0xefc59c][i],[0xa94b43,0x557b79,0x7050a1][i]);house.position.set(x,y,z);house.rotation.y=r;group.add(house);});const tree=makeTree(.48);tree.position.set(-.25,0,.25);group.add(tree);gamePart(group,new THREE.PlaneGeometry(4.8,4.2),0x6fa364,[0,-1.96,0],[1,1,1],[-Math.PI/2,0,0]);update=standardSpin(group,.07); }
  else if (key === "castle") { gamePart(group,new THREE.BoxGeometry(2.8,1.55,1.7),0xb7b6ad,[0,-1.15,0], [1,1,1], [0,0,0], {roughness:.78});[-1.55,1.55].forEach((x)=>{gamePart(group,new THREE.CylinderGeometry(.58,.7,2.75,10),0x989b96,[x,-.65,.05], [1,1,1], [0,0,0], {flatShading:true,roughness:.8});gamePart(group,new THREE.ConeGeometry(.8,.9,10),0x6f6c78,[x,1.15,.05]);});gamePart(group,new THREE.BoxGeometry(.68,1.2,.12),0x28302d,[0,-1.3,.91]);for(let i=-2;i<=2;i++)gamePart(group,new THREE.BoxGeometry(.42,.42,.42),0xc7c4b9,[i*.62,-.14,.64]);update=standardSpin(group,.1); }
  else if (key === "watchtower") { [[-1,0,-.7],[1,0,-.7],[-1,0,.7],[1,0,.7]].forEach(([x,y,z])=>gamePart(group,new THREE.CylinderGeometry(.12,.17,2.5,8),0x805338,[x,-.72,z],[1,1,1],[0,0,x*.07]));gamePart(group,new THREE.BoxGeometry(2.7,.3,2.1),0xa46d42,[0,.45,0]);gamePart(group,new THREE.BoxGeometry(2.35,1.1,1.8),0xd3b17b,[0,1.08,0]);gamePart(group,new THREE.ConeGeometry(1.75,1.1,4),0x5f6b63,[0,2.15,0],[1,1,.78],[0,Math.PI/4,0]);gamePart(group,new THREE.BoxGeometry(.16,2.2,.16),0x805338,[1.25,-.65,1.05],[1,1,1],[0,0,-.25]);update=standardSpin(group,.1); }
  else if (key === "bridge") { gamePart(group,new THREE.BoxGeometry(4.2,.38,1.4),0x969a93,[0,-.75,0], [1,1,1], [0,0,0], {roughness:.86});[-1.7,0,1.7].forEach((x)=>gamePart(group,new THREE.BoxGeometry(.42,1.7,1.25),0x7e827d,[x,-1.34,0]));[-.64,.64].forEach((z)=>{gamePart(group,new THREE.BoxGeometry(4.3,.3,.25),0xb3b3aa,[0,-.28,z]);for(let x=-1.8;x<=1.8;x+=.6)gamePart(group,new THREE.BoxGeometry(.16,.72,.16),0xa4a49c,[x,-.58,z]);});gamePart(group,new THREE.PlaneGeometry(5.6,4),0x315d7f,[0,-1.94,0],[1,1,1],[-Math.PI/2,0,0],{metalness:.15,roughness:.25});update=standardSpin(group,.06); }
  else if (key === "terrain") { gamePart(group,new THREE.CylinderGeometry(2.45,1.85,.72,7),0x6b9a58,[0,-1.67,0], [1,1,1], [0,.2,0], {flatShading:true,roughness:.9});const water=gamePart(group,new THREE.CircleGeometry(3.25,48),0x4ba7c8,[0,-1.94,0],[1,1,1],[-Math.PI/2,0,0],{transparent:true,opacity:.72,metalness:.2,roughness:.18});[[-.85,0,.2,.62],[.7,0,.5,.48]].forEach(([x,y,z,s])=>{const tree=makeTree(s);tree.position.set(x,y,z);group.add(tree);});group.add(makeRocks(4,1.6));update=(time,delta)=>{group.rotation.y+=delta*.07;water.material.opacity=.68+Math.sin(time*1.4)*.08;}; }
  else if (key === "rocks") { group.add(makeRocks(9,1.8));update=standardSpin(group,.12); }
  else if (key === "crate") { object=gamePart(group,new THREE.BoxGeometry(2.15,2.15,2.15),0xb67b45,[0,-.82,0], [1,1,1], [0,.25,0], {roughness:.72});[-.86,.86].forEach((n)=>{gamePart(group,new THREE.BoxGeometry(.18,2.22,.16),0x68432c,[n,-.82,1.1]);gamePart(group,new THREE.BoxGeometry(2.22,.18,.16),0x68432c,[0,-.82+n,1.1]);});gamePart(group,new THREE.BoxGeometry(.16,2.3,.17),0x68432c,[0,-.82,1.13],[1,1,1],[0,0,.78]);update=standardSpin(group,.16); }
  else if (key === "barrel") { object=gamePart(group,new THREE.CylinderGeometry(1,1.12,2.35,20,5),0x9a6036,[0,-.82,0], [1,1,1], [0,0,.08], {roughness:.62});[-1.62,-.82,-.02].forEach((y)=>gamePart(group,new THREE.TorusGeometry(1.05,.08,8,32),0x424846,[0,y,0],[1,1,1],[Math.PI/2,0,0],{metalness:.7,roughness:.28}));update=standardSpin(group,.18); }
  else if (key === "sword-shield") { const shield=gamePart(group,new THREE.CylinderGeometry(1.15,1.15,.22,24),0x557b9d,[-.62,-.35,0],[1,1,1],[Math.PI/2,0,-.18],{metalness:.45});gamePart(group,new THREE.CylinderGeometry(.26,.26,.3,16),0xffd166,[-.62,-.35,.18],[1,1,1],[Math.PI/2,0,0],{metalness:.7});gamePart(group,new THREE.BoxGeometry(.22,2.75,.12),0xdce3e1,[.63,-.25,.25],[1,1,1],[0,0,-.35],{metalness:.82,roughness:.2});gamePart(group,new THREE.ConeGeometry(.27,.7,4),0xdce3e1,[1.08,.97,.25],[1,1,1],[0,0,-.35],{metalness:.82});gamePart(group,new THREE.BoxGeometry(.85,.16,.2),0xffd166,[.28,-1.45,.25],[1,1,1],[0,0,-.35],{metalness:.55});update=standardSpin(group,.12); }
  else if (key === "treasure") { gamePart(group,new THREE.BoxGeometry(2.3,1.2,1.45),0x8f542e,[0,-1.35,0]);const lid=new THREE.Group();lid.position.set(0,-.72,-.65);gamePart(lid,new THREE.CylinderGeometry(.73,.73,2.3,20,1,false,0,Math.PI),0xa96935,[0,.65,.65],[1,1,1],[0,0,Math.PI/2]);group.add(lid);[-.7,0,.7].forEach((x)=>gamePart(group,new THREE.BoxGeometry(.14,1.25,1.52),0x4d5553,[x,-1.34,0],[1,1,1],[0,0,0],{metalness:.65}));for(let i=0;i<9;i++){const coin=gamePart(group,new THREE.CylinderGeometry(.13,.13,.06,18),0xffd166,[(i%3-.9)*.42,-.72+Math.floor(i/3)*.08,(seeded(i)-.5)*.5],[1,1,1],[Math.PI/2,0,0],{metalness:.7,emissive:0x6a4500,emissiveIntensity:.25});}update=(time)=>{lid.rotation.x=-.35-Math.sin(time*.7)*.12;group.rotation.y=Math.sin(time*.3)*.18;}; }
  else if (key === "coin") { object=gamePart(group,new THREE.CylinderGeometry(1.05,1.05,.22,40),0xffd166,[0,-.1,0],[1,1,1],[Math.PI/2,0,0],{metalness:.72,roughness:.2,emissive:0x5a3800,emissiveIntensity:.28});gamePart(group,new THREE.TorusGeometry(1.3,.035,8,64),0x69f5c6,[0,-1.82,0],[1,1,1],[Math.PI/2,0,0],{emissive:0x256d58,emissiveIntensity:.55});update=(time)=>{object.rotation.y=time*2.1;object.position.y=-.1+Math.sin(time*2)*.28;group.children[1].scale.setScalar(1+Math.sin(time*2)*.12);}; }
  else if (key === "car") { gamePart(group,new THREE.BoxGeometry(2.9,.72,1.45),0xff6b55,[0,-.95,0]);gamePart(group,new THREE.BoxGeometry(1.45,.72,1.28),0x9bd9e8,[.15,-.3,0],[1,1,1],[0,0,0],{metalness:.2,roughness:.18});const wheels=[];[-1,1].forEach((x)=>[-.74,.74].forEach((z)=>{const wheel=gamePart(group,new THREE.CylinderGeometry(.38,.38,.28,20),0x252a2b,[x,-1.42,z],[1,1,1],[Math.PI/2,0,0],{roughness:.8});wheels.push(wheel);}));gamePart(group,new THREE.BoxGeometry(.16,.23,1.12),0xffd166,[1.52,-.95,0]);update=(time,delta)=>{group.rotation.y+=delta*.13;wheels.forEach((wheel)=>wheel.rotation.y-=delta*2.2);}; }
  else if (key === "robot") { const head=gamePart(group,new THREE.BoxGeometry(1.15,.9,1),0xf1d6a4,[0,.78,0]);gamePart(group,new THREE.BoxGeometry(1.35,1.35,.85),0x69f5c6,[0,-.38,0]);[-.36,.36].forEach((x)=>gamePart(group,new THREE.SphereGeometry(.11,18,12),0x18252a,[x,.82,.51], [1,1,1], [0,0,0], {emissive:0x69f5c6,emissiveIntensity:.6}));const arms=[],legs=[];[-1,1].forEach((side)=>{arms.push(gamePart(group,new THREE.CapsuleGeometry(.18,.9,6,12),0x9d7cff,[side*.88,-.35,0],[1,1,1],[0,0,side*.2]));legs.push(gamePart(group,new THREE.CapsuleGeometry(.21,.85,6,12),0x384b50,[side*.36,-1.42,0]));});gamePart(group,new THREE.CylinderGeometry(.08,.08,.5,8),0xffd166,[0,1.48,0]);gamePart(group,new THREE.SphereGeometry(.13,16,10),0xff6b55,[0,1.78,0], [1,1,1], [0,0,0], {emissive:0xff3a29,emissiveIntensity:.5});update=(time)=>{head.rotation.y=Math.sin(time*.8)*.35;arms[0].rotation.x=Math.sin(time*1.8)*.5;arms[1].rotation.x=-Math.sin(time*1.8)*.5;group.rotation.y=Math.sin(time*.25)*.2;}; }
  else if (key === "furniture") {
    gamePart(group,new THREE.BoxGeometry(2.2,.18,1.15),0xb98258,[0,-.72,0]);[-.82,.82].forEach((x)=>[-.38,.38].forEach((z)=>gamePart(group,new THREE.BoxGeometry(.13,1.25,.13),0x69452f,[x,-1.35,z])));
    [-1.5,1.5].forEach((x)=>{gamePart(group,new THREE.BoxGeometry(.72,.12,.72),0x9d7cff,[x,-1.05,0]);gamePart(group,new THREE.BoxGeometry(.72,.86,.12),0x8066d5,[x,-.58,-.3]);});
    gamePart(group,new THREE.BoxGeometry(1.7,.58,.72),0x69f5c6,[0,-1.55,-1.35]);gamePart(group,new THREE.BoxGeometry(1.7,.82,.18),0x4dbb96,[0,-1.05,-1.66]);update=standardSpin(group,.08);
  }
  else if (key === "restaurant") {
    gamePart(group,new THREE.BoxGeometry(2.5,.72,.62),0x4e6871,[.42,-1.52,-1.05]);gamePart(group,new THREE.BoxGeometry(2.35,.14,.8),0xf0c98e,[.42,-1.1,-1.05]);
    gamePart(group,new THREE.CylinderGeometry(.88,.88,.12,40),0xd9e3df,[-.85,-1.08,.42]);gamePart(group,new THREE.CylinderGeometry(.45,.52,.2,28),0xff7b54,[-.85,-.96,.42]);
    for(let i=0;i<5;i++)gamePart(group,new THREE.SphereGeometry(.12,14,9),[0x63b95f,0xffd166,0xff6b55][i%3],[-1.15+i*.16,-.78,.42]);
    gamePart(group,new THREE.CylinderGeometry(.12,.18,.7,16),0x69f5c6,[1.1,-.69,-1.05], [1,1,1], [0,0,0], {transparent:true,opacity:.72});gamePart(group,new THREE.TorusGeometry(.46,.08,12,32),0x343a42,[.35,-.92,-.7],[1,1,1],[Math.PI/2,0,0]);update=standardSpin(group,.08);
  }
  else if (key === "city") {
    const blocks=[[-1.35,.9,.2,0x69f5c6],[-.4,1.4,-.55,0x9d7cff],[.72,1.05,.45,0xffd166],[1.5,1.65,-.45,0xff6b8b]];
    blocks.forEach(([x,h,z,color],i)=>{gamePart(group,new THREE.BoxGeometry(.72,h,.74),color,[x,-1.92+h/2,z]);for(let y=0;y<3;y++)gamePart(group,new THREE.BoxGeometry(.1,.1,.03),0xdaf9ff,[x-.18+(y%2)*.36,-1.7+y*.28,z+.385],[1,1,1],[0,0,0],{emissive:0x7adfff,emissiveIntensity:.55});});
    gamePart(group,new THREE.PlaneGeometry(5,4),0x48545b,[0,-1.98,0],[1,1,1],[-Math.PI/2,0,0]);gamePart(group,new THREE.BoxGeometry(5,.04,.42),0x1e252b,[0,-1.94,1.1]);for(let x=-2;x<=2;x+=.55)gamePart(group,new THREE.BoxGeometry(.26,.045,.035),0xffd166,[x,-1.9,1.1]);update=standardSpin(group,.055);
  }
  else if (key === "factory") {
    gamePart(group,new THREE.BoxGeometry(2.9,.3,.9),0x343d42,[0,-1.48,.55]);const rollers=[];for(let x=-1.25;x<=1.25;x+=.42)rollers.push(gamePart(group,new THREE.CylinderGeometry(.12,.12,.9,14),0x9aa4a5,[x,-1.26,.55],[1,1,1],[Math.PI/2,0,0],{metalness:.65}));
    gamePart(group,new THREE.BoxGeometry(1.05,1.45,1.05),0x557b9d,[-1,-1.15,-.78]);gamePart(group,new THREE.CylinderGeometry(.62,.72,1.55,18),0xffd166,[.7,-1.12,-.8]);gamePart(group,new THREE.TorusGeometry(.48,.12,12,28),0xff6b55,[.7,-.38,-.8],[1,1,1],[Math.PI/2,0,0]);
    gamePart(group,new THREE.CylinderGeometry(.14,.14,2.7,12),0x77858c,[1.5,-.78,-.4],[1,1,1],[0,0,.42]);update=(time,delta)=>{group.rotation.y+=delta*.06;rollers.forEach((roller)=>roller.rotation.y-=delta*2.4);};
  }
  else if (key === "cave") {
    for(let i=0;i<11;i++){const a=Math.PI*(i/10);const rock=mesh(new THREE.DodecahedronGeometry(.42+(i%3)*.08,0),i%2?0x59636a:0x768083,{flatShading:true,roughness:.9});rock.position.set(Math.cos(a)*1.75,-1.8+Math.sin(a)*2.05,-.25);rock.rotation.set(a*.7,i*.3,a);group.add(rock);}group.add(makeRocks(8,1.9));
    [-1.1,.95].forEach((x,i)=>{const crystal=gamePart(group,new THREE.ConeGeometry(.22,.95,5),i?0x9d7cff:0x69f5c6,[x,-1.35,.55],[1,1,1],[0,0,i?.18:-.22],{emissive:i?0x372b66:0x1e654f,emissiveIntensity:.65});});update=standardSpin(group,.06);
  }
  else if (key === "pet" || key === "animal") {
    const pet=key==="pet", body=gamePart(group,new THREE.BoxGeometry(pet?1.45:1.8,.82,.82),pet?0xe6b878:0x9b6a45,[0,-.72,0]);const head=gamePart(group,new THREE.BoxGeometry(.8,.78,.75),pet?0xf0c98e:0xaa7650,[1.02,-.55,0]);
    [-.24,.24].forEach((z)=>gamePart(group,new THREE.ConeGeometry(.16,.38,4),0x7a4c33,[1.02,-.02,z],[1,1,1],[0,0,Math.PI]));gamePart(group,new THREE.BoxGeometry(.38,.28,.42),0x503326,[1.45,-.66,0]);
    const legs=[];[-.48,.48].forEach((x)=>[-.28,.28].forEach((z)=>legs.push(gamePart(group,new THREE.BoxGeometry(.19,.78,.19),0x6c4936,[x,-1.48,z]))));const tail=gamePart(group,new THREE.CylinderGeometry(.08,.11,.9,8),0x7a4c33,[-1,-.42,0],[1,1,1],[0,0,-.85]);
    update=(time,delta)=>{group.rotation.y+=delta*.08;legs.forEach((leg,i)=>leg.rotation.z=Math.sin(time*2.7+i*Math.PI)*.28);tail.rotation.z=-.85+Math.sin(time*3)*.3;head.rotation.y=Math.sin(time*.8)*.15;body.position.y=-.72+Math.abs(Math.sin(time*2.7))*.05;};
  }
  else if (key === "spacecraft") {
    gamePart(group,new THREE.CapsuleGeometry(.48,2.25,10,22),0xd7e1e1,[0,0,0],[1,1,1],[0,0,Math.PI/2],{metalness:.58,roughness:.22});gamePart(group,new THREE.SphereGeometry(.4,28,18),0x69f5c6,[.55,.24,0],[1,.52,.72],[0,0,0],{metalness:.15,roughness:.12});
    [-1,1].forEach((side)=>{gamePart(group,new THREE.BoxGeometry(1.35,.11,1.05),0x557b9d,[-.25,-.12,side*.76],[1,1,1],[side*.1,0,0],{metalness:.5});gamePart(group,new THREE.CylinderGeometry(.23,.31,.65,16),0xff6b55,[-1.5,-.05,side*.36],[1,1,1],[0,0,Math.PI/2],{emissive:0x7a190e,emissiveIntensity:.6});});update=(time)=>{group.rotation.y=Math.sin(time*.32)*.35;group.rotation.z=Math.sin(time*.55)*.09;group.position.y=Math.sin(time*.8)*.18;};
  }
  else if (key === "sci-fi-props") {
    gamePart(group,new THREE.BoxGeometry(1.15,1.15,1.15),0x293e4b,[-1,-1.15,.25],[1,1,1],[0,.25,0],{metalness:.5});gamePart(group,new THREE.BoxGeometry(.88,.7,.04),0x69f5c6,[.65,-.62,.45],[1,1,1],[0,-.12,0],{emissive:0x2aa887,emissiveIntensity:.75});gamePart(group,new THREE.BoxGeometry(.12,1.2,.12),0x555f66,[.65,-1.45,.22]);
    gamePart(group,new THREE.CylinderGeometry(.18,.24,1.7,12),0x9d7cff,[1.3,-1.08,-.55],[1,1,1],[0,0,.95],{metalness:.72});const bot=gamePart(group,new THREE.SphereGeometry(.55,24,18),0xffd166,[-.1,.3,-.45],[1,.72,1]);gamePart(group,new THREE.TorusGeometry(.7,.08,10,32),0xff6b55,[-.1,.3,-.45],[1,1,1],[Math.PI/2,0,0],{emissive:0x7a190e,emissiveIntensity:.6});update=(time,delta)=>{group.rotation.y+=delta*.08;bot.position.y=.3+Math.sin(time*1.7)*.14;};
  }
  else if (key === "space-station") {
    gamePart(group,new THREE.CylinderGeometry(.78,.78,3.1,18),0xbec9cb,[0,-.15,0],[1,1,1],[0,0,Math.PI/2],{metalness:.58});[-1.45,1.45].forEach((x)=>gamePart(group,new THREE.TorusGeometry(.82,.12,12,36),0x557b9d,[x,-.15,0],[1,1,1],[0,Math.PI/2,0],{metalness:.6}));
    [-1,1].forEach((z)=>{gamePart(group,new THREE.BoxGeometry(1.35,.18,1.05),0x305b76,[0,-.05,z*1.15],[1,1,1],[0,0,0],{emissive:0x13394d,emissiveIntensity:.4});gamePart(group,new THREE.CylinderGeometry(.34,.34,.9,14),0x9d7cff,[0,-.15,z*.72],[1,1,1],[Math.PI/2,0,0]);});gamePart(group,new THREE.CylinderGeometry(.07,.07,1.8,8),0xffd166,[0,1.2,0]);update=standardSpin(group,.09);
  }
  else if (key === "icon-grid") {
    const icons=[new THREE.BoxGeometry(.7,.7,.22),new THREE.SphereGeometry(.4,24,16),new THREE.TorusGeometry(.38,.13,12,28),new THREE.ConeGeometry(.42,.75,4)];icons.forEach((geo,i)=>{const item=mesh(geo,[0x69f5c6,0xffd166,0xff6b8b,0x9d7cff][i],{metalness:.32});item.position.set((i%2-.5)*1.35,(i<2?.55:-.75),0);group.add(item);});update=(time,delta)=>{group.rotation.y+=delta*.15;group.children.forEach((item,i)=>item.rotation.z=time*(.18+i*.08));};
  }
  else if (key === "spatial-ui") {
    [[-1.15,.35,-.3,1.45,.9,0x263b70],[.35,.05,.15,1.65,1.05,0x1d5b55],[1.2,-.45,.55,1.1,.68,0x70354e]].forEach(([x,y,z,w,h,color],i)=>{gamePart(group,new THREE.BoxGeometry(w,h,.08),color,[x,y,z],[1,1,1],[0,-.28+i*.26,0],{emissive:color,emissiveIntensity:.16});for(let r=0;r<3;r++)gamePart(group,new THREE.BoxGeometry(w*.62,.06,.03),r===0?0x69f5c6:0xc9d3d5,[x,y+h*.2-r*.18,z+.06],[1,1,1],[0,-.28+i*.26,0]);});const cursor=gamePart(group,new THREE.ConeGeometry(.16,.55,3),0xffd166,[.2,-.18,1],[1,1,1],[0,0,-.7]);update=(time)=>{group.rotation.y=Math.sin(time*.35)*.18;cursor.position.x=.2+Math.sin(time*1.2)*.55;cursor.position.y=-.18+Math.cos(time*.9)*.3;};
  }
  else if (key === "physics-stack") {
    const bodies=[];for(let i=0;i<5;i++){const body=gamePart(group,new THREE.BoxGeometry(.75,.75,.75),[0x69f5c6,0x9d7cff,0xffd166][i%3],[0,-1.55+i*.78,0],[1,1,1],[i*.11,i*.16,0]);bodies.push(body);}const ball=gamePart(group,new THREE.SphereGeometry(.38,28,18),0xff6b55,[1.25,-1.4,0]);gamePart(group,new THREE.TorusGeometry(.55,.035,8,40),0x69f5c6,[1.25,-1.92,0],[1,1,1],[Math.PI/2,0,0],{emissive:0x256d58,emissiveIntensity:.6});update=(time)=>{ball.position.y=-1.4+Math.abs(Math.sin(time*1.8))*2.1;bodies.forEach((body,i)=>body.rotation.z=Math.sin(time*.7+i)*.05);};
  }
  else if (key === "asset-pipeline") {
    const stages=[];[-1.55,0,1.55].forEach((x,i)=>{const stage=gamePart(group,i===0?new THREE.IcosahedronGeometry(.55,0):i===1?new THREE.BoxGeometry(.9,.9,.9):new THREE.SphereGeometry(.55,28,18),[0xff6b8b,0xffd166,0x69f5c6][i],[x,-.35,0],[1,1,1],[0,0,0],{metalness:i===2?.5:.1});stages.push(stage);if(i<2){gamePart(group,new THREE.BoxGeometry(.55,.08,.08),0x9d7cff,[x+.78,-.35,0]);gamePart(group,new THREE.ConeGeometry(.16,.36,4),0x9d7cff,[x+1.08,-.35,0],[1,1,1],[0,0,-Math.PI/2]);}});update=(time)=>stages.forEach((stage,i)=>{stage.rotation.x=time*(.2+i*.08);stage.rotation.y=time*(.3+i*.09);});
  }
  else if (key === "component-scene") {
    const parent=new THREE.Group();group.add(parent);const core=gamePart(parent,new THREE.BoxGeometry(1.15,1.15,1.15),0x69f5c6,[0,-.3,0]);[-1,1].forEach((side)=>{const child=new THREE.Group();child.position.x=side*1.35;gamePart(child,new THREE.SphereGeometry(.42,24,16),side>0?0xffd166:0x9d7cff);gamePart(child,new THREE.TorusGeometry(.62,.04,8,36),0xff6b55,[0,0,0],[1,1,1],[Math.PI/2,0,0]);parent.add(child);});update=(time)=>{parent.rotation.y=time*.25;core.rotation.x=time*.4;parent.children.slice(1).forEach((child,i)=>child.rotation.z=time*(i?-.55:.55));};
  }
  else if (key === "render-test") {
    const geos=[new THREE.SphereGeometry(.62,36,24),new THREE.SphereGeometry(.62,36,24),new THREE.SphereGeometry(.62,36,24)];geos.forEach((geo,i)=>{const mats=[new THREE.MeshStandardMaterial({color:0xff6b8b,roughness:.82}),new THREE.MeshStandardMaterial({color:0xffd166,roughness:.2,metalness:.8}),new THREE.MeshPhysicalMaterial({color:0x9d7cff,roughness:.05,transmission:.65,thickness:1,transparent:true})];const item=new THREE.Mesh(geo,mats[i]);item.position.set((i-1)*1.35,-.55,0);item.castShadow=true;group.add(item);});gamePart(group,new THREE.PlaneGeometry(4.6,2.7),0x23302f,[0,-1.24,0],[1,1,1],[-Math.PI/2,0,0]);update=standardSpin(group,.06);
  }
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
  const gameCategories=new Set(["Buildings","Nature","Props","Vehicles","Characters"]);
  const items=data.specimens.filter((item)=>state.specimenCategory==="all"||(state.specimenCategory==="game-world"?gameCategories.has(item.category):item.category===state.specimenCategory));
  $("#three-specimen-grid").innerHTML=items.map((item)=>`<button class="three-specimen-card ${item===state.selected?"active":""}" type="button" data-key="${esc(item.key)}" aria-pressed="${item===state.selected}"><span>${String(item.index).padStart(2,"0")} · ${esc(item.category)}</span><span class="three-specimen-preview"><img data-thumbnail="${esc(item.key)}" src="${thumbnailCache.get(item.key)||"data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=="}" alt="Rendered Three.js preview of ${esc(item.title)}" /><i>Load live 3D ↗</i></span><strong>${esc(item.title)}</strong><code>${esc(item.api)}</code></button>`).join("");
  renderSpecimenFilters();
}
function renderSpecimenFilters() {
  const gameCategories=new Set(["Buildings","Nature","Props","Vehicles","Characters"]);const gameCount=data.specimens.filter((item)=>gameCategories.has(item.category)).length;
  const categories=["all","game-world",...new Set(data.specimens.map((item)=>item.category))];
  $("#three-specimen-filters").innerHTML=categories.map((category)=>`<button type="button" data-specimen-filter="${esc(category)}" class="${state.specimenCategory===category?"active":""}">${category==="all"?`All · ${data.specimens.length}`:category==="game-world"?`Game world · ${gameCount}`:esc(category)}</button>`).join("");
}
function renderLibraryFilters() {
  const categories=["all",...new Set(data.codeLibraries.map((item)=>item.category))];
  $("#three-library-filters").innerHTML=categories.map((category)=>`<button type="button" data-library-category="${esc(category)}" class="${state.category===category?"active":""}">${esc(category)}${category==="all"?` · ${data.codeLibraries.length}`:""}</button>`).join("");
}
function libraryToSpecimen(item) {
  const text=`${item.name} ${item.category} ${item.description}`.toLowerCase();
  if (/racing|vehicle/.test(text)) return "car";
  if (/avatar|vrm|talking character/.test(text)) return "robot";
  if (/voxel|terrain/.test(text)) return "terrain";
  if (/gaussian|particle|quarks|point cloud|splat|potree/.test(text)) return "particles";
  if (/globe|force graph|geospatial/.test(text)) return "galaxy";
  const byCategory={Core:"component-scene",Framework:"component-scene",Helpers:"component-scene",Controls:"orbits",Animation:"rings",Rendering:"render-test",Shaders:"render-test",Text:"extrude",Geometry:"lattice",Pipeline:"asset-pipeline",Physics:"physics-stack",Simulation:"physics-stack",Particles:"particles","Data Viz":"galaxy",Data:"galaxy",Avatars:"robot",XR:"orbits",UI:"spatial-ui",Layout:"spatial-ui",Viewer:"asset-pipeline","Procedural Assets":"polyhedra","Game Controls":"robot","Game Architecture":"component-scene","Game Engine":"city","Game Reference":"city"};
  return byCategory[item.category]||"component-scene";
}
function renderLibraries() {
  const query=state.query.trim().toLowerCase();const items=data.codeLibraries.filter((item)=>(state.category==="all"||item.category===state.category)&&(!query||[item.name,item.repo,item.category,item.description,item.license,item.popularitySignal,item.lastPush,item.stars].join(" ").toLowerCase().includes(query)));
  $("#three-library-count").textContent=`${items.length} of ${data.codeLibraries.length} libraries · visualized`;
  $("#three-library-grid").innerHTML=items.map((item)=>{const specimen=libraryToSpecimen(item);return `<article class="three-library-card"><button class="three-library-preview" type="button" data-live-preview="${esc(specimen)}" aria-label="Open representative ${esc(specimen)} concept for ${esc(item.name)} in the live 3D workbench"><img data-library-thumbnail="${esc(specimen)}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="Representative technical concept for ${esc(item.name)}" /><span>${esc(item.category)} · representative concept</span><i>Open live 3D ↗</i></button><div class="three-library-copy"><div class="card-meta"><span>${esc(item.category)}</span><span>${esc(item.license)}</span></div><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p>${item.stars||item.popularitySignal?`<div class="three-popularity"><strong>${item.stars?`★ ${fmtStars(item.stars)}`:"CURATED"}</strong><span>${esc(item.popularitySignal||`Last push ${item.lastPush}`)}</span></div>`:""}<code>${esc(item.install)}</code><div class="three-card-actions"><button type="button" data-copy="${esc(item.install)}">Copy setup</button><button type="button" data-copy="${esc(item.reusePrompt)}">Copy prompt</button><a href="${esc(item.url)}" target="_blank" rel="noreferrer">GitHub ↗</a></div></div></article>`}).join("");
  applyLibraryThumbnails();
  renderLibraryFilters();
}
function assetVisualKeys(item) {
  const main=visualToSpecimen(item.visual||"model");
  const supporting=({restaurant:["furniture","crate"],city:["car","cottage"],factory:["crate","barrel"],cave:["rocks","treasure"],pet:["animal","robot"],animal:["pet","forest"],spacecraft:["space-station","orbits"],"sci-fi-props":["robot","crate"],"space-station":["spacecraft","sci-fi-props"],"icon-grid":["coin","spatial-ui"],furniture:["cottage","restaurant"],forest:["pine-tree","terrain"],castle:["watchtower","bridge"],dungeon:["treasure","cave"],materials:["glass","render-test"]})[main]||({Nature:["terrain","rocks"],Buildings:["cottage","bridge"],Props:["barrel","coin"],Vehicles:["car","spacecraft"],Characters:["robot","animal"],Materials:["glass","render-test"],Dungeons:["treasure","cave"],General:["polyhedra","crate"]})[item.assetType]||["polyhedra","sphere"];
  return [...new Set([main,...supporting,"sphere","polyhedra"])].slice(0,3);
}
function renderAssets() {
  const items=data.assetLibraries.filter((item)=>state.assetCategory==="all"||item.assetType===state.assetCategory);
  $("#three-asset-count").textContent=`${items.length} of ${data.assetLibraries.length} free sources · 3-view aids`;
  $("#three-asset-filters").innerHTML=["all",...new Set(data.assetLibraries.map((item)=>item.assetType))].map((category)=>`<button type="button" data-asset-category="${esc(category)}" class="${state.assetCategory===category?"active":""}">${category==="all"?"All sources":esc(category)}</button>`).join("");
  $("#three-asset-grid").innerHTML=items.map((item)=>{const visuals=assetVisualKeys(item);return `<article class="three-asset-card"><button class="three-asset-preview" type="button" data-live-preview="${esc(visuals[0])}" aria-label="Open representative ${esc(visuals[0])} category model for ${esc(item.name)} in the live 3D workbench"><span class="three-asset-hero"><img data-asset-thumbnail="${esc(visuals[0])}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="Representative Three.js category model for ${esc(item.name)}" /></span><span class="three-asset-support"><img data-asset-thumbnail="${esc(visuals[1])}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="Supporting representative category model for ${esc(item.name)}" /><img data-asset-thumbnail="${esc(visuals[2])}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="Second supporting representative category model for ${esc(item.name)}" /></span><span class="three-asset-preview-label">${esc(item.assetType)} · representative category models</span><i>Open live 3D ↗</i></button><div class="three-asset-copy"><span class="asset-number">${String(item.index).padStart(2,"0")}</span><div><span class="three-license">${esc(item.license)}</span><h3>${esc(item.name)}</h3><strong>${esc(item.category)}</strong><p>${esc(item.description)}</p>${item.stars||item.popularitySignal?`<div class="three-popularity asset-popularity"><strong>${item.stars?`★ ${fmtStars(item.stars)}`:"POPULAR"}</strong><span>${esc(item.popularitySignal||`Last push ${item.lastPush}`)}</span></div>`:""}</div><div class="three-card-actions"><button type="button" data-copy="${esc(item.reusePrompt)}">Copy research prompt</button><a href="${esc(item.url)}" target="_blank" rel="noreferrer">Browse assets ↗</a></div></div></article>`}).join("");
  applyAssetThumbnails();
}
function visualToSpecimen(visual) {
  return ({forest:"forest",castle:"castle",survival:"crate",car:"car",train:"car",factory:"factory",roads:"bridge",nature:"pine-tree",village:"village",city:"city",dungeon:"treasure",cave:"cave",platformer:"robot",animal:"animal",pet:"pet",rpg:"sword-shield",spacecraft:"spacecraft","space-station":"space-station","sci-fi-props":"sci-fi-props",furniture:"furniture",restaurant:"restaurant","icon-grid":"icon-grid",character:"robot",materials:"render-test",model:"polyhedra",samples:"asset-pipeline"})[visual]||"polyhedra";
}
function applyAssetThumbnails() {
  document.querySelectorAll("[data-asset-thumbnail]").forEach((image)=>{const source=thumbnailCache.get(image.dataset.assetThumbnail);if(source)image.src=source;});
}
function applyLibraryThumbnails() {
  document.querySelectorAll("[data-library-thumbnail]").forEach((image)=>{const source=thumbnailCache.get(image.dataset.libraryThumbnail);if(source)image.src=source;});
}
function generateSpecimenThumbnails() {
  let thumbRenderer;
  try {
    thumbRenderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:"low-power"});thumbRenderer.setSize(320,190,false);thumbRenderer.setPixelRatio(1);thumbRenderer.outputColorSpace=THREE.SRGBColorSpace;thumbRenderer.toneMapping=THREE.ACESFilmicToneMapping;thumbRenderer.toneMappingExposure=1.14;
    const thumbScene=new THREE.Scene();thumbScene.background=new THREE.Color(0x0b1215);thumbScene.add(new THREE.HemisphereLight(0xc9fff0,0x293632,1.5));const sun=new THREE.DirectionalLight(0xffffff,3.25);sun.position.set(3.5,5,4);thumbScene.add(sun);const rim=new THREE.DirectionalLight(0x9d7cff,1.3);rim.position.set(-4,2,-3);thumbScene.add(rim);const floor=new THREE.Mesh(new THREE.CircleGeometry(6,48),new THREE.MeshStandardMaterial({color:0x14201d,roughness:.88}));floor.rotation.x=-Math.PI/2;floor.position.y=-2;thumbScene.add(floor);const thumbCamera=new THREE.PerspectiveCamera(38,320/190,.1,100);thumbCamera.position.set(5.2,3.25,5.8);thumbCamera.lookAt(0,-.15,0);
    data.specimens.forEach((item)=>{const built=objectFactory(item.key);thumbScene.add(built.group);built.update(1.15,.016);thumbRenderer.render(thumbScene,thumbCamera);thumbnailCache.set(item.key,thumbRenderer.domElement.toDataURL("image/jpeg",.82));thumbScene.remove(built.group);built.group.traverse((child)=>{child.geometry?.dispose();const materials=Array.isArray(child.material)?child.material:[child.material];materials.filter(Boolean).forEach((entry)=>entry.dispose());});});
    document.querySelectorAll("[data-thumbnail]").forEach((image)=>{image.src=thumbnailCache.get(image.dataset.thumbnail)||"";});applyAssetThumbnails();applyLibraryThumbnails();
    floor.geometry.dispose();floor.material.dispose();thumbRenderer.dispose();thumbRenderer.forceContextLoss();
  } catch(error) { console.warn("Three.js thumbnails could not be generated",error);thumbRenderer?.dispose(); }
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
$("#three-stat-specimens").textContent=data.specimens.length;$("#three-stat-code").textContent=data.codeLibraries.length;$("#three-stat-assets").textContent=data.assetLibraries.length;
document.addEventListener("click",(event)=>{const livePreview=event.target.closest("[data-live-preview]");if(livePreview){const item=data.specimens.find((candidate)=>candidate.key===livePreview.dataset.livePreview);if(item){selectSpecimen(item);$("#studio").scrollIntoView({behavior:state.paused?"auto":"smooth",block:"start"});}return;}const specimen=event.target.closest("[data-key]");if(specimen){selectSpecimen(data.specimens.find((item)=>item.key===specimen.dataset.key));return;}const specimenFilter=event.target.closest("[data-specimen-filter]");if(specimenFilter){state.specimenCategory=specimenFilter.dataset.specimenFilter;renderSpecimens();return;}const filter=event.target.closest("[data-library-category]");if(filter){state.category=filter.dataset.libraryCategory;renderLibraries();return;}const assetFilter=event.target.closest("[data-asset-category]");if(assetFilter){state.assetCategory=assetFilter.dataset.assetCategory;renderAssets();return;}const copy=event.target.closest("[data-copy]");if(copy)copyText(copy.dataset.copy);});
$("#three-library-search").addEventListener("input",(event)=>{state.query=event.target.value;renderLibraries();});
$("#three-pause").addEventListener("click",(event)=>{state.paused=!state.paused;event.currentTarget.setAttribute("aria-pressed",String(state.paused));event.currentTarget.textContent=state.paused?"▶ Play":"Ⅱ Pause";});
if(state.paused){$("#three-pause").setAttribute("aria-pressed","true");$("#three-pause").textContent="▶ Play";}
$("#three-wireframe").addEventListener("click",(event)=>{state.wireframe=!state.wireframe;event.currentTarget.setAttribute("aria-pressed",String(state.wireframe));applyWireframe();});
$("#three-reset").addEventListener("click",()=>{camera?.position.set(4.8,3.25,5.5);controls?.target.set(0,.15,0);controls?.update();});
$("#three-light").addEventListener("input",(event)=>{if(keyLight)keyLight.intensity=3.2*Number(event.target.value);});
$("#three-copy-recipe").addEventListener("click",()=>copyText(state.selected.recipe));$("#three-copy-prompt").addEventListener("click",()=>copyText(state.selected.reusePrompt));
initScene();
const scheduleThumbnails=window.requestIdleCallback||((callback)=>setTimeout(callback,120));scheduleThumbnails(generateSpecimenThumbnails,{timeout:900});
window.addEventListener("pagehide",()=>{cancelAnimationFrame(animationFrame);controls?.dispose();renderer?.dispose();});
