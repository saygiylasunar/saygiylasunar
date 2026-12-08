<script setup>
import {computed,defineAsyncComponent} from 'vue'
import {useRoute,useRouter,RouterLink} from 'vue-router'
import {byNote} from '../data/kpssLibrary.js'
const Board=defineAsyncComponent(()=>import('../components/KpssGeometryBoard.vue'))
const Solids=defineAsyncComponent(()=>import('../components/KpssSolidExplorer.vue'))
const route=useRoute(),router=useRouter()
const modes=[
 {id:'triangle',title:'Üçgenler',intro:'Köşeleri hareket ettirerek iç açıların, alanın ve yardımcı doğruların birbirleriyle ilişkisini incele.',note:'aci'},
 {id:'vectors',title:'Vektörler',intro:'İki vektörün bileşenlerini değiştir. Paralelkenar yöntemiyle toplam vektörün nasıl oluştuğunu gözlemle.',note:'analitik'},
 {id:'circle',title:'Çember',intro:'Çapın karşısındaki çevre açısının P noktası hareket ettikçe neden dik kaldığını incele.',note:'daire'},
 {id:'parabola',title:'Fonksiyonlar',intro:'İkinci dereceden bir fonksiyonun katsayıları, tepe noktası ve açılma yönü arasındaki ilişkiyi keşfet.',note:'fonksiyon'},
 {id:'solids',title:'Katı cisimler',intro:'Cisimleri döndür, boyutlarını değiştir; yüzey alanı, hacim ve köşegen ilişkilerini gör.',note:'analitik'}
]
const selected=computed(()=>modes.find(m=>m.id===route.query.model)||modes[0])
const note=computed(()=>byNote('matematik',selected.value.note))
function choose(id){router.replace({query:{model:id}})}
</script>
<template>
 <section class="kg-lab">
  <nav class="kp-breadcrumb" aria-label="Konum"><RouterLink to="/kpss">Kütüphane</RouterLink><span>/</span><RouterLink to="/kpss/matematik">Matematik</RouterLink><span>/</span><span>Geometri laboratuvarı</span></nav>
  <p class="kp-kicker">MATEMATİK · GÖRSEL KEŞİF</p>
  <h1 class="kp-page-title">Geometri laboratuvarı</h1>
  <p class="kp-lead">Şekilleri hareket ettir, bağıntıları görünür kıl. Matematiksel ilişkileri kendi hızında keşfet.</p>
  <div class="kg-modes" role="group" aria-label="Geometrik model"><button v-for="m in modes" :key="m.id" type="button" :class="{active:selected.id===m.id}" :aria-pressed="selected.id===m.id" @click="choose(m.id)">{{m.title}}</button></div>
  <div class="kg-workspace">
   <h2>{{selected.title}}</h2><p class="kg-intro">{{selected.intro}}</p>
   <Suspense><template #default><Solids v-if="selected.id==='solids'" key="solids"/><Board v-else :key="selected.id" :mode="selected.id"/></template><template #fallback><p role="status">Görsel model yükleniyor…</p></template></Suspense>
   <RouterLink v-if="note" class="kg-note-link" :to="{path:note.path,hash:note.hash}">İlgili ders anlatımı: {{note.title}} →</RouterLink>
  </div>
  <p class="kg-credit">Geometri: <a href="https://jsxgraph.org/" target="_blank" rel="noopener noreferrer">JSXGraph</a> · Formüller: <a href="https://katex.org/" target="_blank" rel="noopener noreferrer">KaTeX</a> · Üç boyutlu çizim: <a href="https://threejs.org/" target="_blank" rel="noopener noreferrer">Three.js</a></p>
 </section>
</template>
<style scoped>
.kg-lab{max-width:940px;margin:auto}.kg-modes{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 20px}.kg-modes button,.kg-lab :deep(.kg-controls button){border:1px solid var(--kp-rule);background:var(--kp-subtle);border-radius:8px;padding:9px 14px;min-height:40px;font-size:14px}.kg-modes button.active,.kg-lab :deep(.kg-controls button.active){border-color:var(--kp-accent);background:var(--kp-accent-bg);color:var(--kp-accent);font-weight:650}.kg-workspace{border:1px solid var(--kp-rule);background:var(--kp-subtle);padding:clamp(14px,2.8vw,28px);border-radius:14px}.kg-workspace h2{font-size:24px;font-weight:700;margin-bottom:7px}.kg-intro{font-size:15px;color:var(--kp-muted)!important;margin-bottom:20px!important}.kg-lab :deep(.kg-formula){overflow:auto;background:var(--kp-bg);border:1px solid var(--kp-rule);border-radius:9px;text-align:center;padding:14px 10px;color:var(--kp-accent);margin:12px 0}.kg-lab :deep(.kg-controls){display:flex;gap:10px 16px;align-items:center;flex-wrap:wrap;margin:12px 0;font-size:14px}.kg-lab :deep(.kg-controls label){display:flex;gap:6px;align-items:center}.kg-lab :deep(input[type=checkbox]),.kg-lab :deep(input[type=range]){accent-color:var(--kp-accent)}.kg-lab :deep(.kg-board),.kg-lab :deep(.kg-solid){width:100%;height:clamp(300px,44vw,470px);background:var(--kp-bg);border:1px solid var(--kp-rule);border-radius:9px;overflow:hidden;touch-action:none;position:relative}.kg-lab :deep(.kg-solid canvas){display:block;width:100%;height:100%}.kg-lab :deep(.kg-hint){font-size:13px;color:var(--kp-muted);margin:9px 0 16px}.kg-lab :deep(.kg-sliders){display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px;margin:14px 0}.kg-lab :deep(.kg-sliders label){display:grid;gap:7px;font-size:14px;font-weight:600}.kg-lab :deep(.kg-sliders input){width:100%;margin:0}.kg-lab :deep(.kg-measurements){display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin:14px 0}.kg-lab :deep(.kg-measurements div){background:var(--kp-bg);border:1px solid var(--kp-rule);border-radius:8px;padding:12px}.kg-lab :deep(.kg-measurements dt){font-size:12px;color:var(--kp-muted)}.kg-lab :deep(.kg-measurements dd){font-size:17px;font-weight:650;color:var(--kp-accent);margin:5px 0 0;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.kg-lab :deep(.kg-reset){border:1px solid var(--kp-rule);background:var(--kp-bg);border-radius:7px;padding:9px 12px;font-size:13px}.kg-note-link{display:block;color:var(--kp-accent)!important;font-size:14px;margin-top:20px;text-decoration:underline!important}.kg-credit{font-size:12px;color:var(--kp-muted)!important;margin-top:16px!important}.kg-credit a{text-decoration:underline!important}@media(max-width:600px){.kg-lab :deep(.kg-measurements){grid-template-columns:repeat(2,minmax(0,1fr))}.kg-lab :deep(.kg-board),.kg-lab :deep(.kg-solid){height:320px}.kg-modes button{padding:8px 10px;font-size:13px}}
</style>
