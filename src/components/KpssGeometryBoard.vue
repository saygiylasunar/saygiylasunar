<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import JXG from 'jsxgraph'
import katex from 'katex'
import 'katex/dist/katex.min.css'

const props=defineProps({mode:{type:String,default:'triangle'}})
const host=ref(null),error=ref(''),values=ref([]),medians=ref(true),altitudes=ref(false),bisectors=ref(false)
const a=ref(1),b=ref(0),c=ref(-2)
let board, observer, themeObserver, helperGroups={}, updateMeasurements=()=>{}, lastWidth=0,lastHeight=0
const fmt=n=>Number.isFinite(n)?new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(n):'—'
const formula=computed(()=>({
 triangle:String.raw`A=\frac{bh}{2},\quad \alpha+\beta+\gamma=180^\circ`,
 vectors:String.raw`\vec u+\vec v=(u_x+v_x,u_y+v_y)`,
 circle:String.raw`\angle APB=90^\circ\quad (AB=2r)`,
 parabola:String.raw`y=ax^2+bx+c`
}[props.mode]||''))
const formulaHtml=computed(()=>katex.renderToString(formula.value,{throwOnError:false,output:'htmlAndMathml'}))
function colors(){
 const s=getComputedStyle(host.value)
 return {ink:s.getPropertyValue('--kp-text').trim(),accent:s.getPropertyValue('--kp-accent').trim(),water:s.getPropertyValue('--kl-water').trim(),warm:s.getPropertyValue('--kl-hot').trim(),rule:s.getPropertyValue('--kp-rule').trim(),bg:s.getPropertyValue('--kp-bg').trim()}
}
function destroy(){observer?.disconnect();observer=null;if(board){JXG.JSXGraph.freeBoard(board);board=null}helperGroups={}}
function init(){
 destroy();error.value='';values.value=[];lastWidth=0;lastHeight=0;if(!host.value)return
 try{
  const p=colors()
  board=JXG.JSXGraph.initBoard(host.value.id,{boundingbox:[-6,4,6,-4],keepaspectratio:true,axis:false,showNavigation:false,showCopyright:false,pan:{enabled:false},zoom:{enabled:false},keyboard:{enabled:true}})
  const pt=(xy,name,extra={})=>board.create('point',xy,{name,size:5,strokeColor:p.accent,fillColor:p.bg,highlightFillColor:p.accent,highlightStrokeColor:p.accent,label:{strokeColor:p.ink,fontSize:15},...extra})
  const invisible=xy=>board.create('point',xy,{visible:false,fixed:true,name:''})
  const segment=(x,y,extra={})=>board.create('segment',[x,y],{strokeColor:p.accent,strokeWidth:2,...extra})
  const pos=q=>[q.X(),q.Y()]
  const distance=(u,v)=>Math.hypot(u.X()-v.X(),u.Y()-v.Y())
  const angle=(u,v,w)=>{const x=[u.X()-v.X(),u.Y()-v.Y()],y=[w.X()-v.X(),w.Y()-v.Y()];const n=Math.hypot(...x)*Math.hypot(...y);return n?Math.acos(Math.max(-1,Math.min(1,(x[0]*y[0]+x[1]*y[1])/n)))*180/Math.PI:NaN}
  const coords=q=>'('+fmt(q.X())+'; '+fmt(q.Y())+')'
  const axes=()=>{board.create('axis',[[0,0],[1,0]],{strokeColor:p.rule,ticks:{strokeColor:p.rule,label:{strokeColor:p.ink}}});board.create('axis',[[0,0],[0,1]],{strokeColor:p.rule,ticks:{strokeColor:p.rule,label:{strokeColor:p.ink}}})}
  if(props.mode==='triangle'){
   const A=pt([-3,-2],'A'),B=pt([3,-2],'B'),C=pt([-.8,2.3],'C')
   board.create('polygon',[A,B,C],{fillColor:p.accent,fillOpacity:.10,borders:{strokeColor:p.accent,strokeWidth:2},vertices:{visible:true}})
   const vs=[A,B,C]
   helperGroups={medians:[],altitudes:[],bisectors:[]}
   for(let i=0;i<3;i++){
    const v=vs[i],u=vs[(i+1)%3],w=vs[(i+2)%3]
    const mid=invisible([()=> (u.X()+w.X())/2,()=> (u.Y()+w.Y())/2])
    const foot=invisible([0,1].map(j=>()=>{const U=pos(u),W=pos(w),V=pos(v);const dx=W[0]-U[0],dy=W[1]-U[1],d=dx*dx+dy*dy;const t=d?((V[0]-U[0])*dx+(V[1]-U[1])*dy)/d:0;return U[j]+t*(W[j]-U[j])}))
    const split=invisible([0,1].map(j=>()=>{const du=distance(v,u),dw=distance(v,w);return du+dw?(dw*pos(u)[j]+du*pos(w)[j])/(du+dw):pos(u)[j]}))
    helperGroups.medians.push(segment(v,mid,{strokeColor:p.water,dash:2,visible:medians.value}))
    helperGroups.altitudes.push(segment(v,foot,{strokeColor:p.warm,dash:2,visible:altitudes.value}))
    helperGroups.bisectors.push(segment(v,split,{strokeColor:p.accent,dash:3,visible:bisectors.value}))
   }
   const G=pt([()=> (A.X()+B.X()+C.X())/3,()=> (A.Y()+B.Y()+C.Y())/3],'G',{fixed:true,size:3,strokeColor:p.water,fillColor:p.water,visible:medians.value})
   helperGroups.medians.push(G)
   updateMeasurements=()=>{const area=Math.abs((B.X()-A.X())*(C.Y()-A.Y())-(B.Y()-A.Y())*(C.X()-A.X()))/2;const angles=[angle(B,A,C),angle(A,B,C),angle(A,C,B)];values.value=[['Açılar',angles.map(x=>fmt(x)+'°').join(' · ')],['Açı toplamı',area>1e-8?fmt(angles.reduce((x,y)=>x+y,0))+'°':'—'],['Alan',fmt(area)+' br²'],['Çevre',fmt(distance(A,B)+distance(B,C)+distance(C,A))+' br'],['Ağırlık merkezi',coords(G)]]}
  }else if(props.mode==='vectors'){
   axes();const O=pt([0,0],'O',{fixed:true,size:3}),U=pt([2,1],'u',{strokeColor:p.water}),V=pt([1,2],'v',{strokeColor:p.warm}),S=pt([()=>U.X()+V.X(),()=>U.Y()+V.Y()],'u+v',{fixed:true,size:4})
   segment(O,U,{strokeColor:p.water,lastArrow:true,strokeWidth:3});segment(O,V,{strokeColor:p.warm,lastArrow:true,strokeWidth:3});segment(O,S,{lastArrow:true,strokeWidth:3});segment(U,S,{strokeColor:p.warm,dash:2});segment(V,S,{strokeColor:p.water,dash:2})
   updateMeasurements=()=>{const nu=distance(O,U),nv=distance(O,V),dot=U.X()*V.X()+U.Y()*V.Y();values.value=[['u',coords(U)],['v',coords(V)],['u + v',coords(S)],['|u + v|',fmt(distance(O,S))],['u · v',fmt(dot)],['Aralarındaki açı',nu*nv?fmt(Math.acos(Math.max(-1,Math.min(1,dot/(nu*nv))))*180/Math.PI)+'°':'—']]}
  }else if(props.mode==='circle'){
   const O=pt([0,0],'O',{fixed:true,size:3}),A=pt([-3,0],'A',{fixed:true}),B=pt([3,0],'B',{fixed:true})
   const circle=board.create('circle',[O,B],{strokeColor:p.water,strokeWidth:2,fillColor:p.water,fillOpacity:.05})
   const P=board.create('glider',[1,2.8,circle],{name:'P',size:5,strokeColor:p.accent,fillColor:p.bg,label:{strokeColor:p.ink,fontSize:15}})
   segment(A,B,{strokeColor:p.warm});segment(A,P);segment(B,P);segment(O,P,{strokeColor:p.water,dash:2})
   updateMeasurements=()=>{values.value=[['Yarıçap','3 br'],['Çap','6 br'],['Çevre açı ∠APB',distance(A,P)*distance(B,P)>1e-8?fmt(angle(A,P,B))+'°':'—'],['AP',fmt(distance(A,P))+' br'],['BP',fmt(distance(B,P))+' br'],['AP² + BP²',fmt(distance(A,P)**2+distance(B,P)**2)]]}
  }else if(props.mode==='parabola'){
   axes();board.create('functiongraph',[x=>a.value*x*x+b.value*x+c.value],{strokeColor:p.accent,strokeWidth:3})
   pt([()=>a.value===0?0:-b.value/(2*a.value),()=>a.value===0?c.value:c.value-b.value*b.value/(4*a.value)],'T',{fixed:true,visible:()=>a.value!==0,strokeColor:p.warm})
   updateMeasurements=()=>{const d=b.value*b.value-4*a.value*c.value;values.value=[['a',fmt(a.value)],['b',fmt(b.value)],['c',fmt(c.value)],['Diskriminant',a.value===0?'—':fmt(d)],['Tepe noktası',a.value===0?'—':'('+fmt(-b.value/(2*a.value))+'; '+fmt(c.value-b.value*b.value/(4*a.value))+')'],['Grafik türü',a.value===0?'Doğrusal / sabit':a.value>0?'Yukarı açılan':'Aşağı açılan']]}
  }
  board.on('update',updateMeasurements);board.update();updateMeasurements()
  if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(()=>{const w=host.value?.clientWidth,h=host.value?.clientHeight;if(board&&w&&h&&(w!==lastWidth||h!==lastHeight)){lastWidth=w;lastHeight=h;board.resizeContainer(w,h,true);board.update()}});observer.observe(host.value)}
 }catch(e){destroy();error.value='Geometri motoru başlatılamadı.';console.error(e)}
}
watch([medians,altitudes,bisectors],()=>{for(const [key,enabled] of Object.entries({medians:medians.value,altitudes:altitudes.value,bisectors:bisectors.value}))for(const el of helperGroups[key]||[])el.setAttribute({visible:enabled});board?.update()})
watch([a,b,c],()=>{board?.update();updateMeasurements()})
watch(()=>props.mode,async()=>{await nextTick();init()})
function reset(){a.value=1;b.value=0;c.value=-2;medians.value=true;altitudes.value=false;bisectors.value=false;init()}
onMounted(()=>{init();const shell=host.value.closest('.kp-shell');if(shell){themeObserver=new MutationObserver(()=>init());themeObserver.observe(shell,{attributes:true,attributeFilter:['data-reader-theme']})}})
onBeforeUnmount(()=>{themeObserver?.disconnect();destroy()})
</script>
<template>
 <div class="kg-engine">
  <div class="kg-formula" v-html="formulaHtml"></div>
  <div v-if="mode==='triangle'" class="kg-controls" role="group" aria-label="Yardımcı doğrular">
   <label><input type="checkbox" v-model="medians"/> Kenarortay</label><label><input type="checkbox" v-model="altitudes"/> Yükseklik</label><label><input type="checkbox" v-model="bisectors"/> Açıortay</label>
  </div>
  <div v-if="mode==='parabola'" class="kg-sliders"><label v-for="k in ['a','b','c']" :key="k"><span>{{k}} = {{fmt(k==='a'?a:k==='b'?b:c)}}</span><input type="range" min="-3" max="3" step=".25" :value="k==='a'?a:k==='b'?b:c" @input="k==='a'?a=+$event.target.value:k==='b'?b=+$event.target.value:c=+$event.target.value"/></label></div>
  <div ref="host" id="kp-geometry-board" class="jxgbox kg-board" aria-label="Etkileşimli geometri çizimi"></div>
  <p v-if="error" role="alert">{{error}}</p>
  <p class="kg-hint">{{mode==='triangle'?'A, B ve C noktalarını sürükle.':mode==='vectors'?'u ve v uçlarını sürükleyerek vektör toplamını değiştir.':mode==='circle'?'P noktasını çember üzerinde hareket ettir.': 'Katsayıları değiştirerek grafiği gözlemle.'}}</p>
  <dl class="kg-measurements"><div v-for="[label,value] in values" :key="label"><dt>{{label}}</dt><dd>{{value}}</dd></div></dl>
  <button type="button" class="kg-reset" @click="reset">Başlangıç görünümü</button>
 </div>
</template>

<style scoped>
.kg-board :deep(svg text){user-select:none;cursor:default}.kg-board :deep(.JXGtext){font-family:system-ui,sans-serif;margin:0;padding:0;background:transparent}.kg-board :deep(.JXGinfobox){border:0}.kg-board :deep(:focus-visible){outline:2px dotted var(--kp-accent)}
</style>
