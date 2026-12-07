<script setup>
import { computed,ref,watch } from 'vue'
import { RouterLink,RouterView,useRoute } from 'vue-router'
import { library, index, bySubject, byChapter, subjectPath, chapterPath, noteHash, searchIndex } from '../data/kpssLibrary.js'
import '../styles/kpss.css'
const route=useRoute()
const activeSubject=computed(()=>bySubject(route.name==='kpss-atlas'?'cografya':route.params.subject))
const activeChapter=computed(()=>byChapter(activeSubject.value,route.params.chapter))
const sections=['Genel Yetenek','Genel Kültür']
const query=ref('')
const matches=computed(()=>searchIndex(query.value))
const mobileNav=ref(false)
const theme=ref('paper')
const size=ref(17)
try{const t=localStorage.getItem('kpss.reader.theme');if(['paper','pearl','midnight','moss'].includes(t))theme.value=t;const n=Number(localStorage.getItem('kpss.reader.size'));if(n>=15&&n<=21)size.value=n}catch{}
watch([theme,size],([t,n])=>{try{localStorage.setItem('kpss.reader.theme',t);localStorage.setItem('kpss.reader.size',String(n))}catch{}})
watch(()=>route.fullPath,()=>{query.value='';mobileNav.value=false})
</script>
<template>
 <div class="kp-shell" :data-reader-theme="theme" :style="{'--kp-reading-size':size+'px'}">
  <a href="#kp-content" class="kp-skip">İçeriğe geç</a>
  <header class="kp-top">
   <button class="kp-mobile-toggle" type="button" :aria-expanded="mobileNav" aria-controls="kp-navigation" @click="mobileNav=!mobileNav">☰ <span>Dersler</span></button>
   <RouterLink to="/kpss" class="kp-brand"><b>KPSS</b><span>Çalışma kütüphanesi</span></RouterLink>
   <div class="kp-search" @keydown.esc="query=''">
    <label class="kp-sr" for="kp-search">Tüm derslerde ara</label><input id="kp-search" v-model="query" type="search" placeholder="Kavram, konu, şehir ara…" autocomplete="off"/>
    <div v-if="query.trim()" class="kp-search-results">
     <p role="status">{{matches.length}} sonuç <span v-if="matches.length>30">· ilk 30 gösteriliyor</span></p>
     <RouterLink v-for="r in matches.slice(0,30)" :key="r.subject+r.id" :to="{path:r.path,hash:r.hash}" @click="query=''"><b>{{r.title}}</b><small>{{r.subjectTitle}} / {{r.chapter}}</small></RouterLink>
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
        <RouterLink v-if="s.id==='cografya'" to="/kpss/cografya/atlas">İnteraktif atlas</RouterLink>
        <RouterLink :to="subjectPath(s)+'/ornek-sorular'">Örnek sorular</RouterLink>
       </div>
      </div>
     </section>
     <div class="kp-nav-extra"><RouterLink to="/kpss/cikmis-sorular">Çıkmış sorular</RouterLink><RouterLink to="/kpss/cografya/atlas">Türkiye atlası</RouterLink><RouterLink to="/">Ana site ↗</RouterLink></div>
    </nav>
    <p class="kp-sidebar-note">{{index.length}} konu · Saygıyla Sunar</p>
   </aside>
   <main id="kp-content" class="kp-main" tabindex="-1"><RouterView /></main>
   <aside v-if="activeChapter" class="kp-outline"><nav aria-label="Bu sayfada"><h2>Bu sayfada</h2><RouterLink v-for="e in activeChapter.entries" :key="e.id" :to="{path:chapterPath(activeSubject,activeChapter),hash:noteHash(activeSubject,e)}">{{e.title}}</RouterLink></nav></aside>
  </div>
 </div>
</template>
