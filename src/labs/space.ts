import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {SVGRenderer} from 'three/addons/renderers/SVGRenderer.js';
import {sphereSection,mobius} from '../math';
import type {Params,CameraView} from './index';
const green=0x42896d,purple=0x8f98d0,lime=0xd4e78c,amber=0xc79446;
function material(color:number,opacity=1){return new THREE.MeshStandardMaterial({color,side:THREE.DoubleSide,transparent:opacity<1,opacity,roughness:.5,metalness:.05});}
function mesh(geometry:THREE.BufferGeometry,color:number,opacity=1){return new THREE.Mesh(geometry,material(color,opacity));}
function curve(points:THREE.Vector3[],color=green){return new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color}));}
function parametric(fn:(u:number,v:number)=>[number,number,number],uSegments:number,vSegments:number){const vertices:number[]=[];const indices:number[]=[];for(let i=0;i<=uSegments;i++)for(let j=0;j<=vSegments;j++)vertices.push(...fn(i/uSegments,j/vSegments));for(let i=0;i<uSegments;i++)for(let j=0;j<vSegments;j++){const a=i*(vSegments+1)+j,b=(i+1)*(vSegments+1)+j;indices.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();return g;}
function disposeObject(object:THREE.Object3D){object.traverse(o=>{const m=o as THREE.Mesh;if(m.geometry)m.geometry.dispose();if(m.material){const a=Array.isArray(m.material)?m.material:[m.material];a.forEach(x=>x.dispose());}});}
export function createSpace(container:HTMLElement,id:string){
 const canvas=document.createElement('canvas');let context:WebGL2RenderingContext|null=null;try{context=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});}catch{}
 let renderer:THREE.WebGLRenderer|SVGRenderer;
 if(context){const gpu=new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:false,powerPreference:'low-power'});gpu.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer=gpu;container.dataset.renderer='webgl';}
 else{const vector=new SVGRenderer();vector.setQuality('high');vector.setPrecision(3);renderer=vector;container.dataset.renderer='svg';}
 const lightweight=renderer instanceof SVGRenderer;renderer.setClearColor(new THREE.Color(0xeef4ed),1);renderer.domElement.setAttribute('aria-hidden','true');container.append(renderer.domElement);
 const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(38,1,.01,100);const controls=new OrbitControls(camera,container);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=1.5;controls.maxDistance=15;controls.target.set(0,.5,0);
 scene.add(new THREE.AmbientLight(0xffffff,.9));const light=new THREE.DirectionalLight(0xffffff,1.6);light.position.set(3,5,4);scene.add(light);const grid=new THREE.GridHelper(6,12,0xc4d4c6,0xdce6db);grid.position.y=-.02;scene.add(grid);const axes=new THREE.AxesHelper(1.8);axes.setColors(new THREE.Color(0xbf6859),new THREE.Color(0x498661),new THREE.Color(0x6977b1));scene.add(axes);let model=new THREE.Group();scene.add(model);let disposed=false;let lastParams='';let lastView='';
 function draw(){if(!disposed)renderer.render(scene,camera);}
 controls.addEventListener('change',draw);
 const resize=()=>{const w=container.clientWidth||640,h=container.clientHeight||420;if(renderer instanceof THREE.WebGLRenderer)renderer.setSize(w,h,false);else renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();draw();};const observer=new ResizeObserver(resize);observer.observe(container);
 function panel(color:number){const g=new THREE.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);return new THREE.Mesh(g,new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));}
 function update(p:Params,v:CameraView){
  if(disposed)return;
  const viewKey=JSON.stringify(v);if(viewKey!==lastView){const a=v.azimuth*Math.PI/180,e=v.elevation*Math.PI/180,target=id==='gradient'?1.2:['mobius','sections'].includes(id)?0:.5;camera.position.set(v.distance*Math.cos(e)*Math.sin(a),v.distance*Math.sin(e)+target,v.distance*Math.cos(e)*Math.cos(a));controls.target.set(0,target,0);controls.update();lastView=viewKey;}
  const key=JSON.stringify(p);if(key!==lastParams){scene.remove(model);disposeObject(model);model=new THREE.Group();scene.add(model);
   if(id==='nets'){
    const theta=p.fold/100*Math.PI/2;model.scale.setScalar(p.side);const base=panel(green);model.add(base);
    const hinge=(x:number,z:number,px:number,pz:number,axis:'x'|'z',angle:number,color:number)=>{const group=new THREE.Group();group.position.set(x,0,z);const face=panel(color);face.position.set(px,0,pz);group.add(face);group.rotation[axis]=angle;model.add(group);return group;};
    const front=hinge(0,.5,0,.5,'x',-theta,purple);hinge(0,-.5,0,-.5,'x',theta,lime);hinge(.5,0,.5,0,'z',theta,0x8fbdac);hinge(-.5,0,-.5,0,'z',-theta,0x6eaa90);const top=new THREE.Group();top.position.set(0,0,1);top.rotation.x=-theta;const face=panel(0xbfc8e7);face.position.z=.5;top.add(face);front.add(top);
   }
   if(id==='sections'){
    const sphere=mesh(new THREE.SphereGeometry(1,lightweight?24:48,lightweight?12:24),green,.2);model.add(sphere);const plane=mesh(new THREE.PlaneGeometry(2.7,2.7),purple,.2);plane.rotation.x=-Math.PI/2;plane.position.y=p.height;model.add(plane);const r=sphereSection(p.height).radius;model.add(curve(Array.from({length:97},(_,i)=>new THREE.Vector3(r*Math.cos(i/96*Math.PI*2),p.height,r*Math.sin(i/96*Math.PI*2))),0x625ab0));const cut=mesh(new THREE.CircleGeometry(r,48),purple,.45);cut.rotation.x=-Math.PI/2;cut.position.y=p.height;model.add(cut);grid.position.y=-1.02;
   }
   if(id==='vectors'){
    const ghost=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:0xa5b9a8}));ghost.position.set(.5,.5,.5);model.add(ghost);const cube=mesh(new THREE.BoxGeometry(1,1,1),green,.5);cube.position.set(.5*p.a,.5*p.b,.5*p.c);cube.scale.set(p.a,p.b,p.c);model.add(cube);const endpoints=[new THREE.Vector3(p.a,0,0),new THREE.Vector3(0,p.b,0),new THREE.Vector3(0,0,p.c)];endpoints.forEach((point,i)=>{if(point.length()>1e-8)model.add(new THREE.ArrowHelper(point.clone().normalize(),new THREE.Vector3(),point.length(),[0xbf6859,0x498661,0x6977b1][i],.16,.09));});
   }
   if(id==='revolution'){
    const n=p.n;for(let i=0;i<n;i++){const r=((i+.5)/n)**p.p;const disk=mesh(new THREE.CylinderGeometry(r,r,1/n,lightweight?16:40),i%2?green:0x87b29c,.65);disk.position.y=(i+.5)/n;model.add(disk);}const outline=curve(Array.from({length:65},(_,i)=>new THREE.Vector3((i/64)**p.p,i/64,0)),purple);model.add(outline);model.scale.setScalar(1.7);
   }
   if(id==='gradient'){
    const surface=mesh(parametric((u,v)=>{const x=(u-.5)*3,y=(v-.5)*3;return[x,x*x+y*y,y];},lightweight?24:40,lightweight?24:40),green,.68);model.add(surface);const x=p.x,y=p.y,height=x*x+y*y;const point=mesh(new THREE.SphereGeometry(.065,12,8),amber);point.position.set(x,height,y);model.add(point);model.add(curve([new THREE.Vector3(x,0,y),new THREE.Vector3(x,height,y)],amber));const vector=new THREE.Vector3(2*x,0,2*y);if(vector.length()>1e-8)model.add(new THREE.ArrowHelper(vector.clone().normalize(),new THREE.Vector3(x,.025,y),vector.length(),purple,.16,.09));const ground=mesh(new THREE.SphereGeometry(.055,12,8),purple);ground.position.set(x,.025,y);model.add(ground);
   }
   if(id==='mobius'){
    const coordinates=(u:number,v:number):[number,number,number]=>{const [x,y,z]=mobius(u,v);return[x,z,-y];};model.add(mesh(parametric((u,v)=>coordinates(u*2*Math.PI,(v-.5)*.6),lightweight?48:96,lightweight?6:14),purple,.9));const points=Array.from({length:193},(_,i)=>new THREE.Vector3(...coordinates(i/192*4*Math.PI,.3)));model.add(curve(points,green));const point=mesh(new THREE.SphereGeometry(.065,12,8),amber);point.position.set(...coordinates(p.angle*Math.PI/180,.3));model.add(point);grid.visible=false;axes.visible=false;
   }
   lastParams=key;
  }
  resize();draw();
 }
 return{update,dispose(){disposed=true;observer.disconnect();controls.removeEventListener('change',draw);controls.dispose();disposeObject(model);disposeObject(grid);disposeObject(axes);if(renderer instanceof THREE.WebGLRenderer){renderer.dispose();renderer.forceContextLoss();}else renderer.clear();renderer.domElement.remove();}};
}
