<script setup>
import {computed,ref,watch} from 'vue'
import {useRoute,useRouter,RouterLink} from 'vue-router'
import {geoMercator,geoNaturalEarth1,geoOrthographic,geoPath,geoDistance,geoGraticule10} from 'd3-geo'
import {feature} from 'topojson-client'
import world from 'world-atlas/countries-50m.json'
import {vectorLayers,layerById} from '../data/kpssVectorAtlas.js'
import {atlasPalettes} from '../data/kpssAtlasPalettes.js'
import {resolveTopic} from '../data/kpssLibrary.js'
const route=useRoute(),router=useRouter()
const W=900,H=480,rad=Math.PI/180
const countries=feature(world,world.objects.countries).features
const turkey=countries.find(f=>String(f.id)==='792')
const layer=computed(()=>layerById(route.query.layer)||vectorLayers.find(l=>l.id==='volkan'))
const scope=computed(()=>layer.value.scope)
const available=computed(()=>vectorLayers.filter(l=>l.scope===scope.value))
const selectedId=ref(''),paletteId=ref('atlas'),landOpacity=ref(90),depth=ref(true),labels=ref(true),globe=ref(false)
const zoom=ref(1),center=ref([W/2,H/2]),rotation=ref([0,-20]),svg=ref(null)
let drag=null
try{const p=localStorage.getItem('kpss.atlas.palette');if(atlasPalettes.some(x=>x.id===p))paletteId.value=p}catch{}
watch(paletteId,p=>{try{localStorage.setItem('kpss.atlas.palette',p)}catch{}})
const palette=computed(()=>atlasPalettes.find(p=>p.id===paletteId.value)||atlasPalettes[0])
const point=computed(()=>layer.value.points.find(p=>p.id===selectedId.value)||layer.value.points[0])
const links=computed(()=>point.value?.topics.map(resolveTopic).filter(Boolean)||[])
const isGlobe=computed(()=>scope.value==='world'&&globe.value)
const projection=computed(()=>{
 if(isGlobe.value)return geoOrthographic().translate([W/2,H/2]).scale(218).rotate([...rotation.value,0]).clipAngle(90)
 if(scope.value==='turkey'&&turkey)return geoMercator().fitExtent([[45,32],[W-45,H-32]],turkey).clipExtent([[0,0],[W,H]])
 return geoNaturalEarth1().fitExtent([[12,12],[W-12,H-12]],{type:'Sphere'})
})
const path=computed(()=>geoPath(projection.value))
const shapes=computed(()=>countries.map(f=>({id:f.id||f.properties.name,name:f.properties.name,d:path.value(f),turkey:String(f.id)==='792'})).filter(f=>f.d))
const graticule=computed(()=>path.value(geoGraticule10()))
const sphere=computed(()=>path.value({type:'Sphere'}))
const projected=computed(()=>layer.value.points.map((p,i)=>{const xy=projection.value([p.lon,p.lat]);const visible=!isGlobe.value||geoDistance([-rotation.value[0],-rotation.value[1]],[p.lon,p.lat])<Math.PI/2;return {...p,i:i+1,x:xy?.[0],y:xy?.[1],visible:visible&&!!xy&&xy[0]>=0&&xy[0]<=W&&xy[1]>=0&&xy[1]<=H}}).filter(p=>p.visible))
const viewBox=computed(()=>{const z=zoom.value;return [center.value[0]-W/(2*z),center.value[1]-H/(2*z),W/z,H/z].join(' ')})
function reset(){zoom.value=1;center.value=[W/2,H/2];rotation.value=[0,-20]}
function setLayer(id){router.replace({query:{...route.query,layer:id}})}
function setScope(s){setLayer(s==='turkey'?'volkan':'antlasmalar')}
function setZoom(z){zoom.value=Math.max(1,Math.min(8,z));clampCenter()}
function clampCenter(){const x=W/(2*zoom.value),y=H/(2*zoom.value);center.value=[Math.max(x,Math.min(W-x,center.value[0])),Math.max(y,Math.min(H-y,center.value[1]))]}
function move(dx,dy){center.value=[center.value[0]+dx,center.value[1]+dy];clampCenter()}
function rotate(dx,dy){rotation.value=[((rotation.value[0]+dx+540)%360)-180,Math.max(-85,Math.min(85,rotation.value[1]+dy))]}
function focusPoint(p){selectedId.value=p.id;if(isGlobe.value){rotation.value=[-p.lon,-p.lat];return}if(scope.value==='world'){const xy=projection.value([p.lon,p.lat]);if(xy){zoom.value=4;center.value=xy;clampCenter()}}}
function fitPoints(){
 if(isGlobe.value){if(point.value)focusPoint(point.value);return}
 const pts=projected.value;if(!pts.length)return
 const xs=pts.map(p=>p.x),ys=pts.map(p=>p.y)
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
 zoom.value=Math.min(8,Math.max(1,Math.min(W/(x1-x0+100),H/(y1-y0+90))))
 center.value=[(x0+x1)/2,(y0+y1)/2];clampCenter()
}
function down(e){if(e.button!==0||e.target.closest('[data-pin]'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};svg.value?.setPointerCapture(e.pointerId)}
function pointerMove(e){if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;if(isGlobe.value)rotate(dx*.35,-dy*.35);else{const m=svg.value?.getScreenCTM();if(m){move(-dx/m.a,-dy/m.d)}}}
function up(){drag=null}
function key(e){if(e.target!==svg.value)return;const dirs={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};if(dirs[e.key]){e.preventDefault();const [x,y]=dirs[e.key];if(isGlobe.value)rotate(-x*12,y*12);else move(x*W/(8*zoom.value),y*H/(8*zoom.value))}else if(e.key==='+'||e.key==='='){e.preventDefault();setZoom(zoom.value*1.35)}else if(e.key==='-'){e.preventDefault();setZoom(zoom.value/1.35)}else if(e.key==='Home'){e.preventDefault();reset()}}
watch(()=>layer.value.id,()=>{selectedId.value=layer.value.points[0]?.id||'';reset();if(scope.value==='turkey')globe.value=false})
watch(globe,reset)
</script>
<template>
<section class="va-shell">
 <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><span>Vektör atlas</span></nav>
 <p class="kp-kicker">MEKÂNSAL HAFIZA</p><h1 class="kp-page-title">Türkiye ve dünya atlası</h1>
 <p class="kp-lead">Konumları seç, haritada yakınlaştır ve ilişkili konu anlatımına geç. Coğrafya ve tarih için ortak keşif alanı.</p>
 <div class="va-toolbar">
  <div class="va-switch" role="group" aria-label="Harita kapsamı"><button type="button" :class="{active:scope==='turkey'}" :aria-pressed="scope==='turkey'" @click="setScope('turkey')">Türkiye</button><button type="button" :class="{active:scope==='world'}" :aria-pressed="scope==='world'" @click="setScope('world')">Dünya</button></div>
  <label class="va-field">Katman<select :value="layer.id" @change="setLayer($event.target.value)"><optgroup v-for="kind in ['geography','history']" :key="kind" :label="kind==='geography'?'Coğrafya':'Tarih'"><option v-for="l in available.filter(x=>x.kind===kind)" :key="l.id" :value="l.id">{{l.title}}</option></optgroup></select></label>
  <label class="va-field">Palet<select v-model="paletteId"><option v-for="p in atlasPalettes" :key="p.id" :value="p.id">{{p.label}}</option></select></label>
 </div>
 <div class="va-surface" :style="{'--va-water':palette.water,'--va-land':palette.land,'--va-line':palette.border,'--va-pin':palette.pin,'--va-ink':palette.ink,'--va-active':palette.active}">
  <div class="va-map-controls"><div class="va-switch" v-if="scope==='world'" role="group" aria-label="Projeksiyon"><button type="button" :class="{active:!globe}" :aria-pressed="!globe" @click="globe=false">Düzlem</button><button type="button" :class="{active:globe}" :aria-pressed="globe" @click="globe=true">Küre</button></div><div class="va-switch"><button type="button" aria-label="Yakınlaştır" :disabled="zoom>=8" @click="setZoom(zoom*1.35)">+</button><button type="button" aria-label="Uzaklaştır" :disabled="zoom<=1" @click="setZoom(zoom/1.35)">−</button><button type="button" @click="fitPoints">Konumlara odaklan</button><button type="button" @click="reset">Sıfırla</button></div></div>
  <svg ref="svg" class="va-map" :class="{'va-depth':depth}" :viewBox="viewBox" tabindex="0" aria-label="Vektör harita. Ok tuşlarıyla hareket, artı ve eksi ile yakınlaştırma." @pointerdown="down" @pointermove="pointerMove" @pointerup="up" @pointercancel="up" @lostpointercapture="up" @keydown="key">
   <defs><radialGradient id="va-ocean"><stop offset="0%" stop-color="var(--va-line)" stop-opacity=".16"/><stop offset="100%" stop-color="var(--va-water)"/></radialGradient></defs>
   <path v-if="isGlobe" :d="sphere" fill="var(--va-water)" stroke="var(--va-line)" stroke-opacity=".6" vector-effect="non-scaling-stroke"/>
   <path :d="graticule" fill="none" stroke="var(--va-line)" stroke-opacity=".16" stroke-width=".7" vector-effect="non-scaling-stroke"/>
   <g :opacity="landOpacity/100" class="va-land"><path v-for="f in shapes" :key="f.id" :d="f.d" :fill="f.turkey&&scope==='turkey'?'var(--va-land)':'color-mix(in srgb,var(--va-land) 75%,var(--va-water))'" stroke="var(--va-line)" stroke-opacity=".72" stroke-width=".75" vector-effect="non-scaling-stroke"><title>{{f.name}}</title></path></g>
   <g v-for="p in projected" :key="p.id" data-pin="true" role="button" tabindex="0" :aria-label="p.name+(p.date?' '+p.date:'')" :aria-pressed="point?.id===p.id" :transform="'translate('+p.x+' '+p.y+') scale('+1/zoom+')'" class="va-pin" @click.stop="selectedId=p.id" @keydown.enter.stop.prevent="selectedId=p.id" @keydown.space.stop.prevent="selectedId=p.id">
    <title>{{p.name}} {{p.date}}</title><circle r="17" fill="transparent"/><circle v-if="point?.id===p.id" r="13" fill="none" stroke="var(--va-active)" stroke-width="2"/><circle r="8.5" :fill="point?.id===p.id?'var(--va-active)':'var(--va-pin)'" stroke="var(--va-ink)" stroke-width="1.4"/><text text-anchor="middle" y="3.3" font-size="9" font-weight="700" fill="var(--va-ink)">{{p.i}}</text>
    <text v-if="labels&&point?.id===p.id" y="-17" text-anchor="middle" class="va-marker-label">{{p.name}}</text>
   </g>
  </svg>
  <div class="va-map-footer"><span>{{layer.title}} · {{layer.points.length}} konum</span><span>{{isGlobe?'Ortografik küre':'Vektör harita'}} · {{zoom.toFixed(1)}}×</span></div>
 </div>
 <details class="va-appearance"><summary>Görünüm ayarları</summary><div><label>Harita opaklığı <output>{{landOpacity}}%</output><input type="range" min="35" max="100" v-model.number="landOpacity"/></label><label><input type="checkbox" v-model="depth"/> Yumuşak derinlik</label><label><input type="checkbox" v-model="labels"/> Seçili konum etiketi</label></div></details>
 <div class="va-details"><div class="va-locations" role="group" aria-label="Konumlar"><button v-for="(p,i) in layer.points" :key="p.id" type="button" :class="{active:point?.id===p.id}" :aria-pressed="point?.id===p.id" @click="focusPoint(p)"><span>{{i+1}}</span><div>{{p.name}}<small v-if="p.date">{{p.date}}</small></div></button></div><article v-if="point" class="va-info" aria-live="polite"><p class="kp-kicker">{{layer.kind==='history'?'TARİHSEL KONUM':'COĞRAFİ KONUM'}}</p><h2>{{point.name}}</h2><small v-if="point.date">{{point.date}}</small><p>{{point.note}}</p><RouterLink v-for="t in links" :key="t.topicKey" :to="{path:t.path,hash:t.hash}">{{t.title}} →</RouterLink></article></div>
 <p class="va-footnote">{{layer.description||'Seçilmiş çalışma konumları; işaretler yaklaşık yer gösterir, alan dağılımı veya yoğunluk haritası değildir.'}} Altlık: Natural Earth 4.1 / world-atlas, 1:50 milyon ölçekli genelleştirilmiş yakın dönem sınırları. Tarihsel sınır veya hukuki egemenlik beyanı değildir.</p>
 <p class="va-footnote"><a v-if="layer.source" :href="layer.source[1]" target="_blank" rel="noopener noreferrer">{{layer.source[0]}} ↗ · </a><a href="https://www.naturalearthdata.com/about/disputed-boundaries-policy/" target="_blank" rel="noopener noreferrer">Harita veri politikası ↗</a> · <RouterLink to="/kpss/cografya/atlas">Önceki şematik atlas</RouterLink></p>
</section>
</template>
<style scoped>
.va-shell{max-width:1160px;margin:auto}.va-toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:end;margin:20px 0}.va-field{display:grid;gap:4px;font-size:12px;font-weight:650;min-width:130px;flex:1}.va-field select{width:100%;min-height:38px;background:var(--kp-bg);border:1px solid var(--kp-rule);border-radius:8px;padding:7px}.va-switch{display:flex;flex-wrap:wrap;gap:5px}.va-switch button{font-size:13px;padding:8px 10px;border:1px solid var(--kp-rule);border-radius:7px;background:var(--kp-bg);min-height:36px}.va-switch button.active,.va-locations button.active{border-color:var(--kp-accent);background:var(--kp-accent-bg);color:var(--kp-accent);font-weight:650}.va-surface{background:var(--va-water);border:1px solid var(--kp-rule);border-radius:14px;overflow:hidden;box-shadow:var(--kp-shadow-raised)}.va-map-controls{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px;background:var(--kp-panel);border-bottom:1px solid var(--kp-rule)}.va-map{display:block;width:100%;aspect-ratio:900/480;min-height:260px;touch-action:pan-y;cursor:grab;background:radial-gradient(ellipse at center,color-mix(in srgb,var(--va-water) 86%,var(--va-line)),var(--va-water))}.va-map:active{cursor:grabbing}.va-land{transition:opacity .16s}.va-depth .va-land{filter:drop-shadow(0 2px 2px #0005)}.va-pin{cursor:pointer}.va-pin:focus-visible{outline:none}.va-pin:focus-visible circle:nth-last-of-type(1){stroke:var(--va-active);stroke-width:3}.va-marker-label{fill:var(--va-pin);font:700 12px system-ui;paint-order:stroke;stroke:var(--va-water);stroke-width:4px;stroke-linejoin:round;pointer-events:none}.va-map-footer{display:flex;justify-content:space-between;gap:8px;padding:9px 13px;font-size:12px;background:var(--kp-panel);color:var(--kp-muted)}.va-appearance{font-size:13px;margin:12px 0;border:1px solid var(--kp-rule);border-radius:9px;padding:10px 13px}.va-appearance summary{cursor:pointer;font-weight:650}.va-appearance>div{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-top:12px}.va-appearance label{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.va-appearance input{accent-color:var(--kp-accent)}.va-details{display:grid;grid-template-columns:minmax(140px,.8fr) minmax(0,1.2fr);gap:14px;margin:18px 0}.va-locations{max-height:320px;overflow:auto;display:grid;gap:5px;align-content:start}.va-locations button{display:flex;gap:9px;align-items:center;text-align:left;border:1px solid transparent;border-radius:8px;background:var(--kp-panel);padding:9px 10px;font-size:13px}.va-locations button>span{width:25px;height:25px;display:grid;place-items:center;border-radius:50%;background:var(--kp-bg);font-size:11px;font-weight:650;flex:none}.va-locations small{display:block;font-size:11px;color:var(--kp-muted)}.va-info{border:1px solid var(--kp-rule);border-radius:12px;background:var(--kp-panel);padding:18px;box-shadow:var(--kp-shadow-soft)}.va-info h2{font-size:23px;margin:6px 0}.va-info small{display:block;color:var(--kp-accent);margin:0 0 10px}.va-info a{display:block;color:var(--kp-accent);text-decoration:underline;font-size:14px;margin:7px 0}.va-footnote{color:var(--kp-muted)!important;font-size:12px;line-height:1.6}.va-footnote a{text-decoration:underline!important}@media(max-width:600px){.va-details{grid-template-columns:1fr}.va-info{grid-row:1}.va-locations{max-height:180px}.va-map-controls{justify-content:flex-start}.va-map{min-height:220px}.va-toolbar{gap:8px}.va-field{min-width:110px}}@media(prefers-reduced-motion:reduce){.va-land{transition:none}}
</style>
