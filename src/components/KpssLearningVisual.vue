<script setup>
import { computed,ref } from 'vue'
const props=defineProps({block:{type:Object,required:true}})
const configs={
 longitude:{label:'Boylam farkı',min:0,max:20,step:1,start:10,unit:'°',labelOut:'Yerel saat farkı',value:x=>x*4,unitOut:' dk',formula:'Δt = Δλ × 4 dakika'},
 scale:{label:'Ölçek paydası',min:50000,max:1000000,step:50000,start:200000,unit:'',labelOut:'Haritada 1 cm',value:x=>x/100000,unitOut:' km',formula:'Gerçek uzaklık = 1 cm × ölçek paydası'},
 crop:{label:'Ekilen alan',min:10,max:100,step:5,start:40,unit:' ha',labelOut:'Toplam üretim (3 ton/ha)',value:x=>3*x,unitOut:' ton',formula:'Üretim = alan × verim'},
 hydro:{label:'Net düşü',min:10,max:200,step:10,start:80,unit:' m',labelOut:'Yaklaşık güç (Q = 50 m³/s)',value:x=>1000*9.81*50*x*.9/1000000,unitOut:' MW',formula:'P ≈ ρgQHη'},
 energy:{label:'Çalışma süresi',min:1,max:24,step:1,start:5,unit:' saat',labelOut:'100 MW tesiste enerji',value:x=>100*x,unitOut:' MWh',formula:'E = P × t'},
 density:{label:'Tarım alanı',min:100,max:1000,step:50,start:200,unit:' km²',labelOut:'Fizyolojik yoğunluk',value:x=>100000/x,unitOut:' kişi/km²',formula:'100.000 kişi / tarım alanı'},
 ratio:{label:'x değeri',min:1,max:12,step:1,start:4,unit:'',labelOut:'Doğru orantı: y = 2x',value:x=>2*x,unitOut:'',formula:'y = 2x; y = 24/x'},
 percent:{label:'İkinci adımda azalış',min:0,max:50,step:5,start:10,unit:'%',labelOut:'200 TL → %20 artış → azalış',value:x=>240*(1-x/100),unitOut:' TL',formula:'200 × 1,20 × (1 − p/100)'},
 work:{label:'İkinci işçinin tek başına süresi',min:2,max:12,step:1,start:3,unit:' saat',labelOut:'Birlikte bitirme süresi',value:x=>1/(1/6+1/x),unitOut:' saat',formula:'t = 1 / (1/6 + 1/x)'},
 speed:{label:'Dönüş hızı',min:20,max:120,step:5,start:40,unit:' km/sa',labelOut:'Ortalama hız (gidiş 60 km/sa)',value:x=>2/(1/60+1/x),unitOut:' km/sa',formula:'v̄ = 2 / (1/v₁ + 1/v₂)'},
 mixture:{label:'%40 çözeltinin kütlesi',min:0,max:400,step:25,start:300,unit:' g',labelOut:'Son yoğunluk',value:x=>(.4*x+.2*(400-x))/400*100,unitOut:'%',formula:'c = (0,40x + 0,20(400−x)) / 400'},
 area:{label:'Benzerlik katsayısı',min:1,max:3,step:.25,start:2,unit:'×',labelOut:'Alan oranı',value:x=>x*x,unitOut:'×',formula:'A₂ / A₁ = k²'},
 circle:{label:'Yarıçap',min:1,max:10,step:1,start:4,unit:' birim',labelOut:'Daire alanı',value:x=>Math.PI*x*x,unitOut:' br²',formula:'A = πr²; C = 2πr'}
}
const cfg=computed(()=>configs[props.block.kind])
const amount=ref(configs[props.block.kind]?.start??1)
const num=x=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(x)
const result=computed(()=>cfg.value?cfg.value.value(amount.value):0)
const aux=computed(()=>({
 density:[['Aritmetik yoğunluk',100],['Tarımsal yoğunluk',20000/amount.value]],
 ratio:[['Ters orantı: y = 24/x',24/amount.value]],
 circle:[['Çevre',2*Math.PI*amount.value]],
 percent:[['İlk değişimden sonra (TL)',240],['Başlangıç (TL)',200]],
 mixture:[['%20 çözeltinin kütlesi (g)',400-amount.value]]
}[props.block.kind]||[]))
const timelineIndex=ref(0)
const timelineEntry=computed(()=>props.block.items?.[timelineIndex.value])
const diagramKind=computed(()=>props.block.kind)
</script>
<template>
 <figure class="kl-visual" :class="['kl-'+block.type,block.tone?'kl-'+block.tone:'']">
  <figcaption class="kl-heading"><span class="kl-symbol" aria-hidden="true">{{({callout:'↳',flow:'↝',compare:'≋',timeline:'◷',diagram:'◇',model:'∿'})[block.type]}}</span><strong>{{block.title}}</strong></figcaption>
  <p v-if="block.type==='callout'" class="kl-callout-body">{{block.text}}</p>
  <div v-else-if="block.type==='flow'" class="kl-flow-items"><div v-for="(item,i) in block.items" :key="i" class="kl-flow-step"><b>{{item[0]}}</b><span>{{item[1]}}</span></div></div>
  <div v-else-if="block.type==='compare'" class="kl-compare-items"><div v-for="(item,i) in block.items" :key="i" class="kl-compare-cell"><b>{{item[0]}}</b><span>{{item[1]}}</span></div></div>
  <div v-else-if="block.type==='timeline'" class="kl-timeline-body">
   <div class="kl-time-track" role="group" :aria-label="block.title"><button v-for="(item,i) in block.items" :key="i" type="button" :class="{active:i===timelineIndex}" :aria-pressed="i===timelineIndex" @click="timelineIndex=i"><span class="kl-time-dot"></span><span>{{item[0]}}</span><b>{{item[1]}}</b></button></div>
   <div class="kl-time-detail" aria-live="polite"><span>{{timelineEntry[0]}}</span><b>{{timelineEntry[1]}}</b><p>{{timelineEntry[2]}}</p></div>
  </div>
  <div v-else-if="block.type==='model'&&cfg" class="kl-model-body">
   <div class="kl-formula">{{cfg.formula}}</div>
   <label class="kl-slider-label"><span>{{cfg.label}}</span><output>{{num(amount)}}{{cfg.unit}}</output><input v-model.number="amount" type="range" :min="cfg.min" :max="cfg.max" :step="cfg.step"/></label>
   <div class="kl-result" aria-live="polite"><span>{{cfg.labelOut}}</span><b>{{num(result)}}<small>{{cfg.unitOut}}</small></b></div>
   <div v-if="aux.length" class="kl-aux"><div v-for="[label,value] in aux" :key="label"><span>{{label}}</span><b>{{num(value)}}</b></div></div>
   <svg v-if="block.kind==='area'" class="kl-mini-svg" viewBox="0 0 300 115" role="img" aria-label="Benzer üçgenlerin karşılaştırması"><path d="M20 95L50 65L80 95Z" class="kl-fill-a"/><path :d="'M110 95L'+(110+30*amount)+' '+(95-30*amount)+'L'+(110+60*amount)+' 95Z'" class="kl-fill-b"/><text x="50" y="109" text-anchor="middle">1×</text><text :x="110+30*amount" y="109" text-anchor="middle">{{num(amount)}}×</text></svg>
   <svg v-if="block.kind==='circle'" class="kl-mini-svg" viewBox="0 0 300 112" role="img" aria-label="Yarıçapa bağlı değişen daire"><circle cx="150" cy="55" :r="4.8*amount" class="kl-fill-b"/><path :d="'M150 55H'+(150+4.8*amount)" class="kl-line"/><text x="150" y="109" text-anchor="middle">r = {{amount}}</text></svg>
   <div v-if="block.kind==='mixture'" class="kl-mixture-bar" aria-hidden="true"><span :style="{width:(400-amount)/4+'%'}"></span><span :style="{width:amount/4+'%'}"></span></div>
   <button class="kl-reset" type="button" @click="amount=cfg.start">Başlangıç değerine dön</button>
  </div>
  <svg v-else-if="block.type==='diagram'" class="kl-diagram-svg" viewBox="0 0 340 180" role="img" :aria-label="block.title+' — '+block.caption">
   <g v-if="diagramKind==='fault'">
    <path d="M12 58H105L130 112H210L235 58H328V160H12Z" class="kl-earth"/>
    <path d="M12 73H102L127 127H213L238 73H328M12 88H98L123 142H217L242 88H328" class="kl-strata"/>
    <path d="M105 58L153 160M235 58L187 160" class="kl-line kl-dash"/>
    <path d="M95 30H32L43 24M32 30L43 36M245 30H308L297 24M308 30L297 36" class="kl-line"/>
    <text x="62" y="51" text-anchor="middle">Horst</text><text x="278" y="51" text-anchor="middle">Horst</text><text x="170" y="101" text-anchor="middle">Graben</text><text x="170" y="23" text-anchor="middle">Gerilme</text>
   </g>
   <g v-else-if="diagramKind==='fold'">
    <path d="M12 102Q85 15 170 102T328 102L328 143Q252 188 170 143T12 143Z" class="kl-earth"/>
    <path d="M12 117Q85 30 170 117T328 117M12 133Q85 46 170 133T328 133" class="kl-strata"/>
    <text x="86" y="42" text-anchor="middle">Antiklinal</text><text x="247" y="165" text-anchor="middle">Senklinal</text>
    <path d="M12 25H65L55 19M65 25L55 31M328 25H275L285 19M275 25L285 31" class="kl-line"/>
   </g>
   <g v-else-if="diagramKind==='contour'">
    <g v-for="(r,i) in [70,52,36,22]" :key="r"><ellipse cx="100" cy="90" :rx="r" :ry="r*.8" fill="none" class="kl-line"/><text :x="100+r-2" y="85">{{100+i*20}}</text></g>
    <path d="M192 145L220 105L250 89L280 73L328 66" class="kl-line"/><path d="M192 145H328" class="kl-axis"/><text x="260" y="163" text-anchor="middle">Yükselti profili</text><text x="100" y="171" text-anchor="middle">Eş yükselti çizgileri</text>
   </g>
   <g v-else-if="diagramKind==='meander'">
    <path d="M20 55C100 55 78 149 170 130S240 20 320 65" fill="none" stroke="var(--kl-water)" stroke-width="34" stroke-linecap="round"/>
    <path d="M20 55C100 55 78 149 170 130S240 20 320 65" class="kl-line kl-dash"/>
    <path d="M150 153L155 147M205 68L216 82" class="kl-line"/><text x="145" y="169" text-anchor="middle">Dış kıyı: aşınma</text><text x="209" y="59" text-anchor="middle">İç kıyı: birikim</text>
   </g>
   <g v-else-if="diagramKind==='basin'">
    <path d="M12 72L50 35L88 102L137 70L163 90V150H12Z" class="kl-earth"/><path d="M49 48L88 102L163 132" class="kl-water-line"/><path d="M12 133H39V150H12Z M137 130H163V150H137Z" fill="var(--kl-water)"/>
    <path d="M177 80L212 35L254 122L291 48L328 84V150H177Z" class="kl-earth"/><path d="M226 100L254 122L278 92" class="kl-water-line"/><path d="M232 118H271L260 139H241Z" fill="var(--kl-water)"/>
    <text x="87" y="168" text-anchor="middle">Açık havza → deniz</text><text x="254" y="168" text-anchor="middle">Kapalı havza</text>
   </g>
   <g v-else-if="diagramKind==='rain'">
    <path d="M12 150L115 149L205 32L298 150H328V168H12Z" class="kl-earth"/><path d="M13 146H100" class="kl-water-line"/>
    <path d="M30 95Q100 100 165 48M165 48L150 53M165 48L160 63M226 52Q278 90 310 120M310 120L296 115M310 120L305 105" class="kl-line"/>
    <path d="M115 37Q126 21 140 37Q154 21 169 36Q183 36 179 48H118Q103 45 115 37Z" class="kl-fill-a"/>
    <path d="M124 54L118 68M137 54L131 72M150 54L144 68" class="kl-water-line"/>
    <text x="75" y="83" text-anchor="middle">Nemli hava</text><text x="125" y="17" text-anchor="middle">Soğuma ve yağış</text><text x="273" y="48" text-anchor="middle">Alçalan hava</text>
   </g>
   <g v-else-if="diagramKind==='climate'">
    <path d="M35 15V145H325" class="kl-axis"/>
    <g v-for="(v,i) in [102,88,68,48,25,10,5,7,22,50,80,104]" :key="i"><rect :x="42+i*23" :y="145-v" width="13" :height="v" fill="var(--kl-water)" rx="2"/><text :x="48+i*23" y="161" text-anchor="middle">{{['O','Ş','M','N','M','H','T','A','E','E','K','A'][i]}}</text></g>
    <polyline points="48,115 71,113 94,103 117,88 140,70 163,48 186,32 209,34 232,53 255,76 278,95 301,109" class="kl-hot-line"/>
    <text x="40" y="13" class="kl-small">Yağış ▮</text><text x="260" y="13" class="kl-small">Sıcaklık ━</text>
   </g>
   <g v-else-if="diagramKind==='population'">
    <g v-for="(v,i) in [54,45,37,29,22,14,8]" :key="i"><rect :x="85-v" :y="139-i*18" :width="v" height="14" class="kl-fill-a"/><rect x="87" :y="139-i*18" :width="v" height="14" class="kl-fill-b"/></g>
    <g v-for="(v,i) in [23,29,36,43,39,28,17]" :key="i"><rect :x="255-v" :y="139-i*18" :width="v" height="14" class="kl-fill-a"/><rect x="257" :y="139-i*18" :width="v" height="14" class="kl-fill-b"/></g>
    <text x="85" y="169" text-anchor="middle">Geniş taban</text><text x="255" y="169" text-anchor="middle">Dar taban</text><text x="170" y="13" text-anchor="middle">Yaş ↑</text>
   </g>
   <g v-else-if="diagramKind==='interval'">
    <path d="M18 87H322M322 87L313 81M322 87L313 93" class="kl-axis"/>
    <path d="M105 87H235" stroke="var(--kp-accent)" stroke-width="5"/>
    <circle cx="105" cy="87" r="7" fill="var(--kp-bg)" stroke="var(--kp-accent)" stroke-width="3"/><circle cx="235" cy="87" r="7" fill="var(--kp-accent)"/>
    <text x="105" y="114" text-anchor="middle">1</text><text x="235" y="114" text-anchor="middle">3</text><text x="170" y="65" text-anchor="middle">1 &lt; x ≤ 3</text>
   </g>
   <g v-else-if="diagramKind==='sequence'">
    <path d="M35 15V145H325" class="kl-axis"/>
    <polyline points="55,130 130,115 205,100 280,85" class="kl-water-line"/><polyline points="55,130 130,115 205,85 280,25" class="kl-hot-line"/>
    <g v-for="(y,i) in [130,115,100,85]" :key="'a'+i"><circle :cx="55+i*75" :cy="y" r="4" fill="var(--kl-water)"/></g><g v-for="(y,i) in [130,115,85,25]" :key="'b'+i"><circle :cx="55+i*75" :cy="y" r="4" fill="var(--kl-hot)"/></g>
    <text x="55" y="161" text-anchor="middle">1</text><text x="130" y="161" text-anchor="middle">2</text><text x="205" y="161" text-anchor="middle">3</text><text x="280" y="161" text-anchor="middle">4</text><text x="280" y="77" text-anchor="middle">+2</text><text x="280" y="17" text-anchor="middle">×2</text>
   </g>
   <g v-else-if="diagramKind==='slope'">
    <path d="M25 150H320M45 166V15" class="kl-axis"/><path d="M70 130L280 35" class="kl-line"/><path d="M90 121H220V62" class="kl-water-line kl-dash"/><circle cx="90" cy="121" r="5" fill="var(--kp-accent)"/><circle cx="220" cy="62" r="5" fill="var(--kp-accent)"/><text x="154" y="137" text-anchor="middle">Δx</text><text x="231" y="92">Δy</text><text x="260" y="25">m = Δy/Δx</text>
   </g>
   <g v-else-if="diagramKind==='triangle'">
    <path d="M22 140V36L82 140Z" class="kl-fill-a"/><path d="M190 140V50L280 140Z" class="kl-fill-b"/>
    <path d="M22 130H32V140M190 130H200V140" class="kl-line"/>
    <text x="11" y="92">√3</text><text x="51" y="155">1</text><text x="64" y="85">2</text><text x="32" y="52">30°</text><text x="60" y="132">60°</text>
    <text x="175" y="94">1</text><text x="233" y="155">1</text><text x="250" y="85">√2</text><text x="201" y="64">45°</text><text x="253" y="132">45°</text>
   </g>
   <g v-else-if="diagramKind==='authority'">
    <rect x="9" y="12" width="150" height="155" rx="9" class="kl-fill-a"/><text x="84" y="32" text-anchor="middle">Aynı tüzel kişilik</text><rect x="43" y="44" width="82" height="35" rx="5" class="kl-fill-b"/><text x="84" y="65" text-anchor="middle">Üst</text><path d="M84 79V108M84 108L78 100M84 108L90 100" class="kl-line"/><rect x="43" y="111" width="82" height="35" rx="5" class="kl-fill-b"/><text x="84" y="132" text-anchor="middle">Ast</text>
    <rect x="183" y="12" width="146" height="59" rx="9" class="kl-fill-a"/><text x="256" y="45" text-anchor="middle">Merkezî idare</text><path d="M256 71V108M256 108L250 100M256 108L262 100" class="kl-line kl-dash"/><text x="267" y="91" class="kl-small">Kanun</text><rect x="183" y="111" width="146" height="56" rx="9" class="kl-fill-b"/><text x="256" y="144" text-anchor="middle">Yerinden yönetim</text>
   </g>
  </svg>
  <p v-if="block.caption" class="kl-caption">{{block.caption}}</p>
 </figure>
</template>
