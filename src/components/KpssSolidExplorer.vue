<script setup>
import { ref,computed,onMounted,onBeforeUnmount,watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import katex from 'katex'
import 'katex/dist/katex.min.css'
const host=ref(null),shape=ref('cube'),size=ref(2),height=ref(3),wire=ref(true),error=ref('')
const shapes=[['cube','Küp'],['prism','Dikdörtgen prizma'],['pyramid','Kare piramit'],['cone','Koni'],['sphere','Küre'],['cylinder','Silindir']]
const fmt=n=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(n)
const info=computed(()=>{const r=size.value,h=height.value;switch(shape.value){
 case 'cube':return {volume:r**3,area:6*r*r,formula:'V=a^3',label:'Ayrıt',diagonal:Math.sqrt(3)*r}
 case 'prism':return {volume:r*1.5*r*h,area:2*(1.5*r*r+r*h+1.5*r*h),formula:'V=abc',label:'Kısa taban ayrıtı',diagonal:Math.hypot(r,1.5*r,h)}
 case 'pyramid':return {volume:r*r*h/3,area:r*r+2*r*Math.hypot(h,r/2),formula:'V=\\frac{a^2h}{3}',label:'Taban ayrıtı'}
 case 'cone':return {volume:Math.PI*r*r*h/3,area:Math.PI*r*(r+Math.hypot(h,r)),formula:'V=\\frac{\\pi r^2h}{3}',label:'Yarıçap'}
 case 'sphere':return {volume:4*Math.PI*r**3/3,area:4*Math.PI*r*r,formula:'V=\\frac{4}{3}\\pi r^3',label:'Yarıçap'}
 default:return {volume:Math.PI*r*r*h,area:2*Math.PI*r*(r+h),formula:'V=\\pi r^2h',label:'Yarıçap'}
}})
const formulaHtml=computed(()=>katex.renderToString(info.value.formula,{throwOnError:false,output:'htmlAndMathml'}))
let renderer,scene,camera,controls,mesh,edges,grid,resizeObserver,themeObserver
function palette(){const s=getComputedStyle(host.value);return {bg:s.getPropertyValue('--kp-bg').trim(),accent:s.getPropertyValue('--kp-accent').trim(),rule:s.getPropertyValue('--kp-rule').trim(),ink:s.getPropertyValue('--kp-text').trim()}}
function render(){if(renderer&&scene&&camera)renderer.render(scene,camera)}
function disposeObject(obj){if(!obj)return;scene?.remove(obj);obj.geometry?.dispose();if(Array.isArray(obj.material))obj.material.forEach(m=>m.dispose());else obj.material?.dispose()}
function rebuild(){
 if(!scene)return
 disposeObject(mesh);disposeObject(edges)
 const r=size.value,h=height.value,p=palette();let geometry
 switch(shape.value){
  case 'cube':geometry=new THREE.BoxGeometry(r,r,r);break
  case 'prism':geometry=new THREE.BoxGeometry(r,h,1.5*r);break
  case 'pyramid':geometry=new THREE.ConeGeometry(r/Math.sqrt(2),h,4);geometry.rotateY(Math.PI/4);break
  case 'cone':geometry=new THREE.ConeGeometry(r,h,48);break
  case 'sphere':geometry=new THREE.SphereGeometry(r,40,24);break
  default:geometry=new THREE.CylinderGeometry(r,r,h,48)
 }
 mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:p.accent,roughness:.75,metalness:0,transparent:true,opacity:.72,side:THREE.DoubleSide}));scene.add(mesh)
 edges=new THREE.LineSegments(shape.value==='sphere'?new THREE.WireframeGeometry(geometry):new THREE.EdgesGeometry(geometry,15),new THREE.LineBasicMaterial({color:p.ink,transparent:true,opacity:.62}));edges.visible=wire.value;scene.add(edges)
 scene.background=new THREE.Color(p.bg);render()
}
function resize(){if(!renderer||!host.value)return;const w=host.value.clientWidth,h=host.value.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();render()}
function resetCamera(){if(!camera)return;camera.position.set(7,5,8);controls.target.set(0,0,0);controls.update();render()}
onMounted(()=>{try{
 renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));host.value.appendChild(renderer.domElement)
 renderer.domElement.setAttribute('aria-label','Döndürülebilir üç boyutlu geometrik cisim')
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(42,1,.1,100)
 scene.add(new THREE.HemisphereLight(0xffffff,0x64748b,2.5));const light=new THREE.DirectionalLight(0xffffff,2.2);light.position.set(5,7,6);scene.add(light)
 controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=false;controls.enablePan=false;controls.minDistance=5;controls.maxDistance=22;controls.addEventListener('change',render)
 resetCamera();rebuild();resize()
 if(typeof ResizeObserver!=='undefined'){resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host.value)}
 const shell=host.value.closest('.kp-shell');if(shell){themeObserver=new MutationObserver(rebuild);themeObserver.observe(shell,{attributes:true,attributeFilter:['data-reader-theme']})}
 }catch(e){error.value='Bu tarayıcıda WebGL başlatılamadı. Formülleri ve ölçümleri yine kullanabilirsin.';console.error(e)}})
watch([shape,size,height],rebuild);watch(wire,v=>{if(edges){edges.visible=v;render()}})
onBeforeUnmount(()=>{resizeObserver?.disconnect();themeObserver?.disconnect();controls?.dispose();disposeObject(mesh);disposeObject(edges);renderer?.dispose();renderer?.domElement.remove()})
</script>
<template>
 <div class="kg-engine">
  <div class="kg-controls" role="group" aria-label="Geometrik cisim"><button v-for="[id,label] in shapes" :key="id" type="button" :aria-pressed="shape===id" :class="{active:shape===id}" @click="shape=id">{{label}}</button></div>
  <div class="kg-formula" v-html="formulaHtml"></div>
  <div class="kg-sliders"><label><span>{{info.label}}: {{fmt(size)}} br</span><input v-model.number="size" type="range" min=".5" max="3" step=".25"/></label><label v-if="!['cube','sphere'].includes(shape)"><span>Yükseklik: {{fmt(height)}} br</span><input v-model.number="height" type="range" min=".5" max="5" step=".25"/></label></div>
  <div ref="host" class="kg-solid" v-show="!error"></div><p v-if="error" role="status">{{error}}</p>
  <p class="kg-hint">Fare veya dokunarak döndür; kaydırarak yakınlaştır. Prizmanın uzun taban ayrıtı kısa ayrıtın 1,5 katıdır.</p>
  <div class="kg-controls"><label><input type="checkbox" v-model="wire"/> Kenarları göster</label><button type="button" @click="resetCamera">Kamera görünümünü sıfırla</button></div>
  <dl class="kg-measurements"><div><dt>Hacim</dt><dd>{{fmt(info.volume)}} br³</dd></div><div><dt>Yüzey alanı</dt><dd>{{fmt(info.area)}} br²</dd></div><div v-if="info.diagonal"><dt>Cisim köşegeni</dt><dd>{{fmt(info.diagonal)}} br</dd></div></dl>
 </div>
</template>
