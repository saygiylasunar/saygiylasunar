<template>
  <div class="cw">
    <header class="cw-mast">
      <RouterLink to="/cuvuk" class="cw-brand">
        <img src="/cuvuk/illustrations/cuvuk.svg" width="56" height="56" alt="" />
        <span><strong>{{ L(cuvukIndex.title) }}</strong><small>{{ tr ? 'Evren ansiklopedisi' : 'Universe encyclopedia' }}</small></span>
      </RouterLink>
      <RouterLink to="/cuvuk/kok" class="cw-mast-kok" :aria-label="tr ? 'Kemirkent Özel Kuvvetleri' : 'Kemirkent Special Forces'"><img src="/cuvuk/kok.svg" alt="KÖK" width="48" height="56" /><span>KÖK<small>{{ tr ? 'Özel Kuvvetler' : 'Special Forces' }}</small></span></RouterLink>
      <div class="cw-mast-meta"><strong>{{ cuvukArticles.length }}</strong><small>{{ tr ? 'madde' : 'articles' }}</small></div>
    </header>
    <nav class="cw-hub-nav" :aria-label="tr ? 'Evren kategorileri' : 'Universe categories'">
      <RouterLink to="/cuvuk" :class="{ 'cw-current': !article && !route.hash }">{{ tr ? 'Ana sayfa' : 'Overview' }}</RouterLink>
      <RouterLink v-for="group in cuvukGroups" :key="group.id" :to="{ path: '/cuvuk', hash: '#kategori-' + group.id }" :class="{ 'cw-current': article?.group === group.id || (!article && route.hash === '#kategori-' + group.id) }">{{ L(group.label) }}</RouterLink>
    </nav>
    <div class="cw-layout">
      <aside class="cw-side">
        <label for="cw-search">{{ tr ? 'Wiki’de ara' : 'Search the wiki' }}</label>
        <input id="cw-search" v-model="query" type="search" placeholder="Çuvuk, Dam, KÖK…" />
        <button class="cw-nav-toggle" type="button" :aria-expanded="mobileNav || !!query.trim()" aria-controls="cw-article-nav" @click="toggleNavigation">{{ tr ? 'Madde dizini' : 'Article index' }} <span aria-hidden="true">{{ mobileNav || query.trim() ? '−' : '+' }}</span></button>
        <nav id="cw-article-nav" :class="{ 'cw-nav-open': mobileNav || query.trim() }" :aria-label="tr ? 'Wiki maddeleri' : 'Wiki articles'">
          <RouterLink to="/cuvuk" exact-active-class="cw-active">{{ tr ? 'Ana sayfa' : 'Overview' }}</RouterLink>
          <template v-for="group in cuvukGroups" :key="group.id">
            <div v-if="filtered.some(a => a.group === group.id)" class="cw-group">
              <h2>{{ L(group.label) }}</h2>
              <RouterLink v-for="a in filtered.filter(a => a.group === group.id)" :key="a.slug" :to="'/cuvuk/' + a.slug" exact-active-class="cw-active">{{ L(a.title) }}</RouterLink>
            </div>
          </template>
          <p v-if="query.trim() && !filtered.length" class="cw-muted" role="status">{{ tr ? 'Sonuç bulunamadı.' : 'No results found.' }}</p>
        </nav>
      </aside>
      <article class="cw-article">
        <div class="cw-breadcrumb"><RouterLink to="/cuvuk">{{ L(cuvukIndex.title) }}</RouterLink><span v-if="article"> / {{ L(cuvukGroups.find(g => g.id === article.group).label) }}</span></div>
        <div class="cw-heading">
          <h1>{{ article ? L(article.title) : L(cuvukIndex.title) }}</h1>
          <div class="cw-article-meta"><span>{{ article ? (tr ? 'Evren arşivi' : 'Universe archive') : (tr ? 'Karakterler, tarihçe ve dünyalar' : 'Characters, history and worlds') }}</span><span>{{ article ? (tr ? 'Ansiklopedi maddesi' : 'Encyclopedia article') : (tr ? 'Keşfet' : 'Explore') }}</span></div>
        </div>
        <template v-if="article">
          <p class="cw-lead">{{ L(article.summary) }}</p>
          <div class="cw-reading" :class="{ 'cw-has-info': article.facts || portrait(article.slug) }">
            <aside v-if="article.facts || portrait(article.slug)" class="cw-infobox" :aria-label="tr ? 'Karakter bilgi kutusu' : 'Character infobox'">
              <h2>{{ L(article.title) }}</h2>
              <figure v-if="portrait(article.slug)" class="cw-portrait" :class="{ 'cw-emblem': article.slug === 'kok' }">
                <img :src="portrait(article.slug)" :alt="L(article.title)" width="240" height="240" />
                <figcaption>{{ article.slug === 'kok' ? (tr ? 'KÖK amblemi' : 'KÖK emblem') : (tr ? 'Karakter referansı' : 'Character reference') }}</figcaption>
              </figure>
              <dl v-if="article.facts" class="cw-facts">
                <div v-for="fact in article.facts" :key="fact.label.tr"><dt>{{ L(fact.label) }}</dt><dd>{{ L(fact.value) }}</dd></div>
              </dl>
              <figure v-if="article.slug === 'cuvuk'" class="cw-portrait cw-variant"><img src="/cuvuk/characters/cuvuk-kok.svg" :alt="tr ? 'Çuvuk, KÖK görünümü' : 'Çuvuk, KÖK appearance'" width="240" height="240" loading="lazy" /><figcaption><RouterLink to="/cuvuk/kok">{{ tr ? 'KÖK görünümü' : 'KÖK appearance' }}</RouterLink></figcaption></figure>
              <div class="cw-info-foot"><RouterLink to="/cuvuk/kemirkent">Kemirkent</RouterLink> · {{ article.group === 'characters' ? (tr ? 'Karakter arşivi' : 'Character archive') : (tr ? 'Kurum arşivi' : 'Institution archive') }}</div>
            </aside>
            <div class="cw-text-column">
            <nav class="cw-toc" :aria-label="tr ? 'İçindekiler' : 'Contents'">
              <strong>{{ tr ? 'İçindekiler' : 'Contents' }}</strong>
              <ol><li v-for="(s,i) in article.sections" :key="i"><RouterLink :to="{ path: route.path, hash: '#bolum-' + (i+1) }">{{ L(s.title) }}</RouterLink></li></ol>
            </nav>
            <section v-for="(s,i) in article.sections" :id="'bolum-' + (i+1)" :key="i" class="cw-section"><h2>{{ L(s.title) }}</h2><p>{{ L(s.body) }}</p></section>
            </div>
          </div>
          <section v-if="article.events" class="cw-section"><h2>{{ tr ? 'Olay dizisi' : 'Event sequence' }}</h2><ol class="cw-timeline"><li v-for="(event,i) in article.events" :key="i" :class="{ 'cw-bridge': event.bridge }"><span class="cw-node">{{ event.code }}</span><span>{{ L(event.title) }}<small v-if="event.bridge">{{ tr ? 'Birleşik anlatı · devam evresi' : 'Unified narrative · continuation' }}</small></span></li></ol></section>
          <section class="cw-section"><h2>{{ tr ? 'Ayrıca bakınız' : 'See also' }}</h2><ul class="cw-related"><li v-for="a in related" :key="a.slug"><RouterLink :to="'/cuvuk/' + a.slug">{{ L(a.title) }}</RouterLink></li></ul></section>
          <div class="cw-category">{{ tr ? 'Kategori:' : 'Category:' }} <RouterLink :to="{path:'/cuvuk',hash:'#kategori-' + article.group}">{{ L(cuvukGroups.find(g => g.id === article.group).label) }}</RouterLink></div>
        </template>
        <template v-else>
          <div class="cw-welcome cw-universe-intro">
            <div class="cw-welcome-copy">
              <span class="cw-kicker">{{ tr ? 'Evrenin hikâyesi' : 'The story of the universe' }}</span>
              <h2>{{ tr ? 'Bir kunduzun dünyasından bir medeniyete.' : 'From one beaver’s world to a civilisation.' }}</h2>
              <p class="cw-intro">{{ tr ? 'Çuvuk’un Maceraları; mühendislik, görsel tasarım, edebiyat ve oyun geliştiriciliğini bir araya getiren, Ersen Filiz tarafından oluşturulmuş kurgusal bir anlatı evrenidir. İnsanların gündelik hayatını, mesleklerini, dostluklarını, çelişkilerini ve duygusal deneyimlerini hayvan karakterler üzerinden yeniden yorumlar. Mizah ile melankoli, teknoloji ile doğa, kişisel hikâyeler ile toplumsal meseleler aynı dünyada buluşur.' : 'Çuvuk’s Adventures is a fictional narrative universe created by Ersen Filiz, bringing together engineering, visual design, literature and game development. Through animal characters, it reinterprets everyday life, professions, friendships, contradictions and emotional experiences. Humour meets melancholy, technology meets nature, and personal stories meet social questions in the same world.' }}</p>
              <RouterLink class="cw-intro-action" to="/cuvuk/cuvuk">{{ tr ? 'Çuvuk’u tanı' : 'Meet Çuvuk' }} <span aria-hidden="true">→</span></RouterLink>
            </div>
            <figure class="cw-holo-panel">
              <img src="/cuvuk/illustrations/cuvuk-wireframe.svg" :alt="tr ? 'Çuvuk’un devre çizgileriyle oluşturulmuş holografik tasviri' : 'Holographic illustration of Çuvuk with circuit traces'" width="460" height="440" />
              <figcaption><span>ÇUVUK / VECTOR</span><span>{{ tr ? 'Holografik görünüm' : 'Holographic view' }}</span></figcaption>
            </figure>
          </div>
          <section class="cw-section cw-about-universe">
            <h2>{{ tr ? 'Çuvuk’un Maceraları nedir?' : 'What is Çuvuk’s Adventures?' }}</h2>
            <p>{{ tr ? 'Hikâyenin merkezinde, dünyaya “Nasıl çözeriz?” sorusuyla bakan bir kunduz vardır. Çuvuk kusursuz bir kahraman değil, kendi kararlarının sonuçlarıyla da yüzleşen bir mühendistir. Etrafındaki karakterler, farklı meslekleri ve insan hâllerini temsil eden özgün kişiliklere sahiptir.' : 'At the heart of the story is a beaver who asks, “How can we solve this?” Çuvuk is not a flawless hero, but an engineer who must also face the consequences of his own decisions. The characters around him have distinct personalities reflecting different professions and human experiences.' }}</p>
            <p>{{ tr ? 'Ana anlatı, su, enerji ve veri akışı üzerine kurulmuş Dam medeniyetinde başlar. Bir altyapı krizi ve Segmentasyon Operasyonu, bu düzeni sarsar. Sonraki ittifaklar ve yeniden kuruluş süreci Kemirkent’in tarihsel temelini oluşturur; Kemirkent Özel Kuvvetleri (KÖK) ise bu dünyanın sonraki kurumsal döneminde yer alır.' : 'The main narrative begins in Dam, a civilisation built around water, energy and data flows. An infrastructure crisis and the Segmentation Operation disrupt this order. Subsequent alliances and reconstruction form Kemirkent’s historical foundation; Kemirkent Special Forces (KÖK) belongs to the later institutional era of this world.' }}</p>
            <p>{{ tr ? 'Kemirkent adı, kemirmek fiilinin çağrıştırdığı kemirgenler ile kent kavramının birleşimidir. Bir gerçek şehirden ziyade, karakterlerin ve hikâyelerin ortak yaşama alanını ifade eder. Bu isim, farklı yaratıcı çalışmaların süreklilik içinde buluştuğu yer olarak sanatsal bir anlam taşır.' : 'The name Kemirkent combines the rodent association of the Turkish verb kemirmek (to gnaw) with kent (city). Rather than referring to a real city, it denotes the shared home of these characters and stories. The name has artistic significance as a place where different creative works meet in continuity.' }}</p>
          </section>
          <section class="cw-section cw-start-section">
            <h2>{{ tr ? 'Nereden başlamalı?' : 'Where to begin?' }}</h2>
            <div class="cw-start-grid">
              <RouterLink v-for="item in startArticles" :key="item.slug" :to="'/cuvuk/' + item.slug" class="cw-start-card">
                <span class="cw-start-label">{{ L(item.label) }}</span>
                <strong>{{ L(item.title) }} <span aria-hidden="true">↗</span></strong>
                <p>{{ L(item.description) }}</p>
              </RouterLink>
            </div>
          </section>
          <section v-for="group in cuvukGroups" :key="group.id" :id="'kategori-' + group.id" class="cw-section">
            <h2>{{ L(group.label) }}</h2>
            <div v-if="group.id === 'characters'" class="cw-gallery">
              <RouterLink v-for="a in cuvukArticles.filter(a => a.group === group.id)" :key="a.slug" :to="'/cuvuk/' + a.slug" class="cw-gallery-item">
                <div class="cw-gallery-image">
                  <img v-if="portrait(a.slug)" :src="portrait(a.slug)" :alt="L(a.title)" loading="lazy" width="144" height="144" />
                  <span v-else class="cw-unillustrated">{{ tr ? 'Görsel yok' : 'No artwork' }}</span>
                </div>
                <strong>{{ L(a.title) }}</strong><small>{{ L(a.summary) }}</small>
              </RouterLink>
            </div>
            <div v-else class="cw-index">
              <div v-for="a in cuvukArticles.filter(a => a.group === group.id)" :key="a.slug" class="cw-index-row"><RouterLink :to="'/cuvuk/' + a.slug" class="cw-index-link"><img v-if="a.slug === 'kok'" src="/cuvuk/kok.svg" alt="" width="32" height="36" />{{ L(a.title) }}</RouterLink><span>{{ L(a.summary) }}</span></div>
            </div>
          </section>
          <p class="cw-note">{{ tr ? 'Arşiv yaşayan bir kaynaktır. Kesinleşmiş bilgiler ile yorumlar ve geliştirme taslakları ayrı tutulur.' : 'The archive is a living resource. Established information is kept distinct from interpretations and development concepts.' }}</p>
        </template>
        <footer class="cw-credit">{{ tr ? 'Yaratıcı evren · Ersen Filiz / Saygıyla Sunar' : 'Creative universe · Ersen Filiz / Saygıyla Sunar' }}</footer>
      </article>
    </div>
  </div>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { locale } from '../lib/locale.js'
import { cuvukArticles, cuvukGroups, cuvukIndex, getCuvukArticle } from '../content/cuvukWiki.js'
const route = useRoute()
const startArticles = [
  {
    "slug": "dam",
    "label": {
      "tr": "01 · Köken",
      "en": "01 · Origins"
    },
    "title": {
      "tr": "Dam",
      "en": "Dam"
    },
    "description": {
      "tr": "Baraj medeniyeti ve eski düzen.",
      "en": "The dam civilisation and the old order."
    }
  },
  {
    "slug": "kronoloji",
    "label": {
      "tr": "02 · Tarihçe",
      "en": "02 · History"
    },
    "title": {
      "tr": "Ana hikâye",
      "en": "Main story"
    },
    "description": {
      "tr": "Kırılmadan yeniden kuruluşa.",
      "en": "From rupture to reconstruction."
    }
  },
  {
    "slug": "kemirkent",
    "label": {
      "tr": "03 · Dünya",
      "en": "03 · World"
    },
    "title": {
      "tr": "Kemirkent",
      "en": "Kemirkent"
    },
    "description": {
      "tr": "Kentin kimliği ve tarihsel mirası.",
      "en": "The city’s identity and historical legacy."
    }
  },
  {
    "slug": "kok",
    "label": {
      "tr": "04 · Kurumlar",
      "en": "04 · Institutions"
    },
    "title": {
      "tr": "KÖK",
      "en": "KÖK"
    },
    "description": {
      "tr": "Yeni dönemin özel kuvvetleri.",
      "en": "Special forces of the new era."
    }
  }
]
const query = ref('')
const mobileNav = ref(false)
function toggleNavigation() { if (query.value.trim()) { query.value = ''; mobileNav.value = false } else mobileNav.value = !mobileNav.value }
watch(() => route.path, () => { mobileNav.value = false; query.value = '' })
const portraitSlugs = new Set(['cuvuk','pacos','kurnik','keleya','fikfik','kirtik','moshi','bambuzor','gidik'])
const portrait = slug => slug === 'kok' ? '/cuvuk/kok.svg' : portraitSlugs.has(slug) ? '/cuvuk/characters/' + slug + '.svg' : null
const tr = computed(() => locale.value === 'tr')
const L = value => value?.[locale.value] ?? value?.tr ?? ''
const article = computed(() => getCuvukArticle(route.params.slug))
const related = computed(() => (article.value?.related ?? []).map(getCuvukArticle).filter(Boolean))
const normalize = value => value.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i')
const filtered = computed(() => {
  const term = normalize(query.value.trim())
  if (!term) return cuvukArticles
  return cuvukArticles.filter(a => normalize([a.slug, L(a.title), L(a.summary), ...a.sections.flatMap(s => [L(s.title), L(s.body)])].join(' ')).includes(term))
})
</script>
<style scoped src="../styles/cuvuk-wiki.css"></style>
