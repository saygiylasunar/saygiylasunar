<script setup>
import { computed,ref,watch,nextTick,onMounted,onBeforeUnmount } from 'vue'
import { RouterLink,RouterView,useRoute,useRouter } from 'vue-router'
import { library, index, bySubject, byChapter, subjectPath, chapterPath, noteHash, searchIndex } from '../data/kpssLibrary.js'
import '../styles/kpss.css'
const route=useRoute()
const router=useRouter()
const topbar=ref(null), searchBox=ref(null), searchInput=ref(null), main=ref(null)
const searchOpen=ref(false), cursor=ref(-1), activeNote=ref(''), headerHeight=ref(64)
let frame=0, resizeObserver
const activeSubject=computed(()=>bySubject(route.name==='kpss-atlas'?'cografya':route.name==='kpss-geometry-lab'?'matematik':route.params.subject))
const activeChapter=computed(()=>byChapter(activeSubject.value,route.params.chapter))
const sections=['Genel Yetenek','Genel Kültür']
const query=ref('')
const matches=computed(()=>searchIndex(query.value))
const visibleMatches=computed(()=>matches.value.slice(0,30))
const showResults=computed(()=>searchOpen.value&&!!query.value.trim())
const mobileNav=ref(false)
const theme=ref('paper')
const size=ref(17)
try{const t=localStorage.getItem('kpss.reader.theme');if(['paper','pearl','midnight','moss'].includes(t))theme.value=t;const n=Number(localStorage.getItem('kpss.reader.size'));if(n>=15&&n<=21)size.value=n}catch{}
watch([theme,size],([t,n])=>{try{localStorage.setItem('kpss.reader.theme',t);localStorage.setItem('kpss.reader.size',String(n))}catch{}})
watch(query,value=>{cursor.value=-1;searchOpen.value=!!value.trim()})
function closeSearch(){searchOpen.value=false;cursor.value=-1}
function selectResult(r){if(!r)return;query.value='';closeSearch();searchInput.value?.blur();router.push({path:r.path,hash:r.hash})}
function searchKeys(e){
 if(e.key==='Escape'){closeSearch();return}
 if(!showResults.value||!visibleMatches.value.length)return
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();const n=visibleMatches.value.length
  cursor.value=e.key==='ArrowDown'?(cursor.value+1)%n:cursor.value<=0?n-1:cursor.value-1
  nextTick(()=>document.getElementById('kp-result-'+cursor.value)?.scrollIntoView({block:'nearest'}))
 }else if(e.key==='Enter'){e.preventDefault();selectResult(visibleMatches.value[Math.max(0,cursor.value)])}
}
function measure(){headerHeight.value=topbar.value?.offsetHeight||64;trackReading()}
function trackReading(){
 if(frame)return
 frame=requestAnimationFrame(()=>{frame=0;const notes=main.value?.querySelectorAll('.kp-note')||[];let current=notes[0]?.id||'';for(const note of notes){if(note.getBoundingClientRect().top<=headerHeight.value+100)current=note.id;else break}activeNote.value=current})
}
function outside(e){if(!searchBox.value?.contains(e.target))closeSearch()}
function shortcuts(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();searchInput.value?.focus();searchOpen.value=true}if(e.key==='Escape')mobileNav.value=false}
watch(()=>route.fullPath,async()=>{query.value='';closeSearch();mobileNav.value=false;await nextTick();trackReading()})
onMounted(()=>{measure();if(typeof ResizeObserver!=='undefined'){resizeObserver=new ResizeObserver(measure);resizeObserver.observe(topbar.value)}window.addEventListener('scroll',trackReading,{passive:true});window.addEventListener('resize',measure);document.addEventListener('pointerdown',outside);document.addEventListener('keydown',shortcuts)})
onBeforeUnmount(()=>{resizeObserver?.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',trackReading);window.removeEventListener('resize',measure);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',shortcuts)})
</script>
<template>
 <div class="kp-shell" :data-reader-theme="theme" :style="{'--kp-reading-size':size+'px','--kp-top-height':headerHeight+'px'}">
  <a href="#kp-content" class="kp-skip" @click.prevent="main?.focus();main?.scrollIntoView({block:'start'})">İçeriğe geç</a>
  <header ref="topbar" class="kp-top">
   <button class="kp-mobile-toggle" type="button" :aria-expanded="mobileNav" aria-controls="kp-navigation" @click="mobileNav=!mobileNav">☰ <span>Dersler</span></button>
   <RouterLink to="/kpss" class="kp-brand"><b>KPSS</b><span>Çalışma kütüphanesi</span></RouterLink>
   <div ref="searchBox" class="kp-search" @keydown="searchKeys">
    <label class="kp-sr" for="kp-search">Tüm derslerde ara</label><input id="kp-search" ref="searchInput" v-model="query" type="search" role="combobox" aria-autocomplete="list" :aria-expanded="showResults" :aria-controls="showResults?'kp-search-options':undefined" :aria-activedescendant="showResults&&cursor>=0?'kp-result-'+cursor:undefined" placeholder="Kavram, konu, şehir ara…" autocomplete="off" @focus="searchOpen=true" @blur="closeSearch"/><kbd class="kp-search-key">Ctrl K</kbd>
    <div v-if="showResults" class="kp-search-results">
     <p role="status">{{matches.length}} sonuç <span v-if="matches.length>30">· ilk 30 gösteriliyor</span></p>
     <div id="kp-search-options" role="listbox"><div v-for="(r,i) in visibleMatches" :id="'kp-result-'+i" :key="r.subject+r.id" role="option" :aria-selected="cursor===i" class="kp-result" :class="{'kp-highlight':cursor===i}" @pointerdown.prevent @click="selectResult(r)"><b>{{r.title}}</b><small>{{r.subjectTitle}} / {{r.chapter}}</small></div></div>
     <p v-if="!matches.length">Başka bir kavramla ara.</p>
    </div>
   </div>
   <div class="kp-settings"><label class="kp-sr" for="kp-theme">Okuma teması</label><select id="kp-theme" v-model="theme"><option value="paper">Kâğıt</option><option value="pearl">Pearl</option><option value="midnight">Midnight</option><option value="moss">Moss</option></select><button type="button" aria-label="Yazıyı küçült" :disabled="size<=15" @click="size--">A−</button><button type="button" aria-label="Yazıyı büyüt" :disabled="size>=21" @click="size++">A+</button><RouterLink class="kp-exit" to="/">Ana site ↗</RouterLink></div>
  </header>
  <div class="kp-grid" :class="{'kp-wide':!activeChapter}">
   <aside id="kp-navigation" class="kp-sidebar" :class="{'kp-open':mobileNav}">
    <nav aria-label="Ders kütüphanesi">
     <RouterLink to="/kpss" class="kp-nav-home">Kütüphane</RouterLink>
     <section v-for="section in sections" :key="section" class="kp-nav-group">
      <h2>{{section}}</h2>
      <div v-for="s in library.filter(x=>x.group===section)" :key="s.id" class="kp-nav-subject">
       <RouterLink :to="subjectPath(s)" class="kp-subject-link" :class="{'kp-current-subject':activeSubject?.id===s.id}">{{s.title}} <span>{{s.chapters.reduce((n,g)=>n+g.entries.length,0)}}</span></RouterLink>
       <div v-if="activeSubject?.id===s.id" class="kp-chapters">
        <RouterLink v-for="g in s.chapters" :key="g.id" :to="chapterPath(s,g)">{{g.title}}</RouterLink>
        <RouterLink v-if="s.id==='cografya'" to="/kpss/atlas?layer=volkan">Türkiye vektör atlası</RouterLink>
        <RouterLink v-if="s.id==='tarih'" to="/kpss/atlas?layer=antlasmalar">Tarih atlası</RouterLink>
        <RouterLink v-if="s.id==='matematik'" to="/kpss/matematik/geometri-laboratuvari">Geometri laboratuvarı</RouterLink>
        <RouterLink :to="subjectPath(s)+'/ornek-sorular'">Örnek sorular</RouterLink>
       </div>
      </div>
     </section>
     <div class="kp-nav-extra"><RouterLink to="/kpss/kaynak-indeksi">Kaynak ve kavram indeksi</RouterLink><RouterLink to="/kpss/cikmis-sorular">Çıkmış sorular</RouterLink><RouterLink to="/kpss/atlas">Türkiye ve dünya atlası</RouterLink><RouterLink to="/kpss/matematik/geometri-laboratuvari">Geometri laboratuvarı</RouterLink><RouterLink to="/">Ana site ↗</RouterLink></div>
    </nav>
    <p class="kp-sidebar-note">{{index.length}} konu · Saygıyla Sunar</p>
   </aside>
   <main id="kp-content" ref="main" class="kp-main" tabindex="-1"><RouterView /></main>
   <aside v-if="activeChapter" class="kp-outline"><nav aria-label="Bu sayfada"><h2>Bu sayfada</h2><RouterLink v-for="e in activeChapter.entries" :key="e.id" :to="{path:chapterPath(activeSubject,activeChapter),hash:noteHash(activeSubject,e)}" :class="{'kp-reading-active':activeNote===noteHash(activeSubject,e).slice(1)}" :aria-current="activeNote===noteHash(activeSubject,e).slice(1)?'location':undefined">{{e.title}}</RouterLink></nav></aside>
  </div>
 </div>
</template>
