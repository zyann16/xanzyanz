const $=s=>document.querySelector(s),sb=supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
const did=localStorage.am_dev||(localStorage.am_dev=crypto.randomUUID());
let me=JSON.parse(localStorage.am_user||'null'),page='home',chan,pl=[],ti=0;
const COL=['#FFD93D','#FF6B9D','#4D96FF'],ini=n=>(n||'AP').trim().slice(0,2).toUpperCase();
const av=(u,c='')=>`<div class="av ${c}">${u.avatar?`<img src="${u.avatar}">`:ini(u.name)}</div>`;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hm=d=>new Date(d).toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=0;setTimeout(()=>e.hidden=1,3500)}
const fail=(w='MENU')=>toast(`WADUH ${(me?.name||'KAMU').toUpperCase()}!! ${w} INI LAGI ADA KENDALA MOHON BERSABAR YAA`);
async function up(file,path){const {error}=await sb.storage.from('media').upload(path,file,{upsert:true});if(error)throw error;return sb.storage.from('media').getPublicUrl(path).data.publicUrl}
// LOGIN
$('#lb').onclick=async()=>{const n=$('#ln').value.trim(),u=$('#lu').value.trim().toLowerCase().replace(/\s/g,''),e=$('#le');e.textContent='';
 if(!n||!u)return e.textContent='Isi NAMA dan USERNAME dulu.';
 try{const {data:x}=await sb.from('users').select('*').eq('username',u).maybeSingle();
  if(x&&x.device!==did){const alt=[];for(let i=0;i<3;i++){const c=u+Math.floor(Math.random()*900+100);const {data:t}=await sb.from('users').select('username').eq('username',c).maybeSingle();if(!t)alt.push(c)}
   return e.textContent=`Username sudah dipakai. Coba: ${alt.join(', ')}`}
  if(x){me=x;await sb.from('users').update({name:n}).eq('username',u);me.name=n}
  else{const {data,error}=await sb.from('users').insert({username:u,name:n,role:'USER',device:did}).select().single();if(error)throw error;me=data}
  localStorage.am_user=JSON.stringify(me);enter()}catch(err){fail('MENU')}};
function enter(){$('#login').hidden=1;$('#loader').hidden=0;setTimeout(()=>{$('#loader').hidden=1;$('#app').hidden=0;go('home');loadPl()},1500)}
// NAV
async function go(p){page=p;const v=$('#view');v.classList.add('out');await new Promise(r=>setTimeout(r,180));v.classList.remove('out');v.style.animation='none';v.offsetHeight;v.style.animation='';
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.p==p));
 $('#ht').textContent={home:'PROFIL',tools:'TOOLS',chat:'GB CHAT',profile:'PROFILE'}[p]||p.toUpperCase();$('#hsub').textContent='AM PREM';$('#hav').innerHTML=av(me).replace(/^<div class="av ">|<\/div>$/g,'');
 if(chan){sb.removeChannel(chan);chan=null}
 try{await ({home,tools,chat,profile,dev,inbox}[p])(v)}catch(e){fail('MENU')}}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>go(b.dataset.p));
$('#theme').onclick=()=>{const i=(COL.indexOf(getComputedStyle(document.documentElement).getPropertyValue('--bg').trim().toUpperCase())+1)%3;document.documentElement.style.setProperty('--bg',COL[i]);localStorage.am_col=i};
if(localStorage.am_col)document.documentElement.style.setProperty('--bg',COL[localStorage.am_col]);
$('#bell').onclick=()=>go('inbox');
// HOME
async function home(v){const {data:s}=await sb.from('settings').select('*').eq('key','banner').maybeSingle();const src=s?.value||'banner/banner.mp4';
 v.innerHTML=`<div class="card banner"><video src="${src}" autoplay muted loop playsinline preload="auto" disablepictureinpicture controlslist="nodownload noplaybackrate"></video><div class="tag">BANNER MP4 · 16:9</div></div>
 <div class="card"><h2>VERIFIKASI AKUN</h2><label>EMAIL</label><input id="em" type="email" placeholder="target@gmail.com"><button class="btn y full" id="sd">KIRIM VERIFIKASI MAGIC LINK</button>
 <label>MAGIC LINK</label><input id="ml" placeholder="https://alight.creative/xxxx"><button class="btn b full" id="vf">VERIFIKASI AKUN</button></div>`;
 const vid=v.querySelector('video');vid.addEventListener('pause',()=>vid.play());vid.play().catch(()=>{});vid.oncontextmenu=e=>e.preventDefault();
 $('#sd').onclick=()=>api('premium/amprem',{email:$('#em').value});$('#vf').onclick=()=>api('premium/amprem-verif',{email:$('#em').value,link:$('#ml').value})}
async function api(path,q){try{const r=await fetch(`/api/proxy?path=${path}&`+new URLSearchParams(q));if(!r.ok)throw 0;const d=await r.json();modal(`<h2>HASIL</h2><div class="it"><pre style="white-space:pre-wrap;word-break:break-all;font-size:12px">${esc(JSON.stringify(d,null,2))}</pre></div><button class="btn y full" onclick="modal()">TUTUP</button>`)}catch{fail('TOOLS')}}
function modal(h){const m=$('#modal');if(!h){m.hidden=1;return}m.innerHTML=`<div class="card">${h}</div>`;m.hidden=0}
// TOOLS
const TOOLS=[['HD VIDEO','Perjelas kualitas video.','tools/hdvid','url','Media'],['HAPUS BG','Hapus latar foto.','tools/remove-bg','url','Media'],['AM FIND','Cari akun atau data.','tools/amfind','q','Akun'],['WEB2ZIP','Simpan website jadi ZIP.','tools/web2zip','url','Tampilan'],['SPOTIFY ALBUM','Info album Spotify.','music/spotify/album','url','Media'],['SPOTIFY DL','Unduh lagu Spotify.','music/spotify/download','url','Media'],['SPOTIFY PLAYLIST','Isi playlist Spotify.','music/spotify/playlist','url','Media'],['SPOTIFY CARI','Cari lagu Spotify.','music/spotify/search','q','Media'],['INSTAGRAM','Unduh dari Instagram.','download/instagram','url','Media'],['PINTEREST','Unduh dari Pinterest.','download/pinterest','url','Media'],['PINTEREST V2','Unduh Pinterest cadangan.','download/pinterest-v2','url','Media'],['TIKTOK','Unduh TikTok.','download/tiktok','url','Media']];
function tools(v){let f='Semua',q='';const draw=()=>{const l=TOOLS.map((t,i)=>[t,i]).filter(([t])=>(f=='Semua'||t[4]==f)&&t[0].toLowerCase().includes(q));
 v.innerHTML=`<div class="card"><input id="sq" placeholder="CARI TOOLS" value="${q}"><div class="chips">${['Semua','Akun','Tampilan','Media'].map(c=>`<button class="btn ${c==f?'on':''}" data-f="${c}">${c.toUpperCase()}</button>`).join('')}</div>
 <div class="grid">${l.map(([t,i],n)=>`<div class="tool"><span class="num" style="background:${COL[n%3]=='#FFD93D'?'#FFD93D':COL[n%3]}">${String(i+1).padStart(2,'0')}</span><h3>${t[0]}</h3><p>${t[1]}</p><button class="btn y" data-t="${i}">BUKA</button></div>`).join('')}</div></div>`;
 v.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;draw()});const s=$('#sq');s.oninput=()=>{q=s.value.toLowerCase();const p=s.selectionStart;draw();$('#sq').focus();$('#sq').setSelectionRange(p,p)};
 v.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const t=TOOLS[b.dataset.t];modal(`<h2>${t[0]}</h2><label>${t[3]=='url'?'LINK / URL':'KATA KUNCI'}</label><input id="ti"><button class="btn y full" id="tg">JALANKAN</button><button class="btn w full" onclick="modal()">TUTUP</button>`);$('#tg').onclick=()=>api(t[2],{[t[3]]:$('#ti').value})})};draw()}
// CHAT
async function chat(v){v.innerHTML=`<div class="card"><div class="card hd hrow" style="box-shadow:4px 4px 0 #000;margin-bottom:12px"><h3 style="font-size:18px">RUANG OBROLAN</h3><span class="live" style="margin-left:auto">AKTIF</span></div><div class="chat" id="cl"></div>
 <div class="row"><input id="ci" placeholder="TULIS PESAN..." style="flex:3"><button class="btn b" id="cs">KIRIM</button></div><div class="row"><button class="btn w" id="cp">+ FOTO</button><input type="file" id="cf" accept="image/*" hidden></div></div>`;
 const add=m=>{const mine=m.username==me.username;$('#cl').insertAdjacentHTML('beforeend',`<div class="m ${mine?'me':''}"><small>${mine?'KAMU':esc(m.name).toUpperCase()} [ ${m.role} ] · ${hm(m.created_at)}</small><div class="bub ${!mine&&m.role=='DEV'?'o':''}">${m.image?`<img src="${m.image}">`:''}${esc(m.text)}</div></div>`);$('#cl').scrollTop=1e9};
 const {data}=await sb.from('messages').select('*').order('created_at',{ascending:false}).limit(60);(data||[]).reverse().forEach(add);
 chan=sb.channel('gc').on('postgres_changes',{event:'INSERT',schema:'public',table:'messages'},p=>add(p.new)).subscribe();
 const send=async img=>{const t=$('#ci').value.trim();if(!t&&!img)return;$('#ci').value='';const {error}=await sb.from('messages').insert({username:me.username,name:me.name,role:me.role,text:t,image:img||null});if(error)fail('MENU')};
 $('#cs').onclick=()=>send();$('#ci').onkeydown=e=>e.key=='Enter'&&send();$('#cp').onclick=()=>$('#cf').click();
 $('#cf').onchange=async e=>{try{const f=e.target.files[0];if(f)send(await up(f,`chat/${Date.now()}-${f.name}`))}catch{fail('MENU')}}}
// PROFILE
async function profile(v){v.innerHTML=`<div class="card y" style="text-align:center">${av(me,'big')}<h1>${esc(me.name).toUpperCase()}</h1><span class="live" style="display:inline-block;margin:10px 0;background:var(--g)">${me.role}</span><div class="row"><button class="btn b" id="pf">GANTI FOTO</button><button class="btn w" id="lo">KELUAR</button></div><input type="file" id="pi" accept="image/*" hidden></div>
 <div class="card"><h2>DATA AKUN</h2><label>NAMA</label><input id="pn" value="${esc(me.name)}"><label>USERNAME</label><input value="${esc(me.username)}" disabled><label>ROLE</label><input value="${me.role}" disabled><button class="btn y full" id="ps">SIMPAN NAMA</button></div>
 <div class="card w"><h2 style="font-size:20px">TAMPILAN</h2><div class="hrow"><b>WARNA TEMA</b><div class="row" style="margin:0 0 0 auto">${COL.map((c,i)=>`<div class="sw" style="background:${c}" data-c="${i}"></div>`).join('')}</div></div></div>
 <div class="card"><h2 style="font-size:20px">REQUEST FITUR/TOOLS</h2><textarea id="rq" rows="3" placeholder="KIRIMKAN PERMINTAAN KAMU"></textarea><button class="btn b full" id="rs">KIRIM</button></div>
 <div class="card"><h2 style="font-size:20px">HUBUNGI DEV</h2><textarea id="hq" rows="3" placeholder="TULIS MASALAH ANDA"></textarea><button class="btn b full" id="hs">KIRIM</button></div>${me.role=='DEV'?'<button class="btn p full" id="dv">MENU DEV</button>':''}`;
 $('#pf').onclick=()=>$('#pi').click();$('#pi').onchange=async e=>{try{const u=await up(e.target.files[0],`avatar/${me.username}`+'?'+Date.now()).catch(()=>up(e.target.files[0],`avatar/${me.username}-${Date.now()}`));await upd({avatar:u});profile(v)}catch{fail('MENU')}};
 $('#ps').onclick=async()=>{try{await upd({name:$('#pn').value.trim()||me.name});toast('TERSIMPAN')}catch{fail('MENU')}};$('#lo').onclick=()=>{localStorage.removeItem('am_user');location.reload()};
 v.querySelectorAll('[data-c]').forEach(s=>s.onclick=()=>{document.documentElement.style.setProperty('--bg',COL[s.dataset.c]);localStorage.am_col=s.dataset.c});
 const tk=(id,k,t)=>$(id).onclick=async()=>{const x=$(t).value.trim();if(!x)return;const {error}=await sb.from('tickets').insert({username:me.username,name:me.name,kind:k,text:x});error?fail('MENU'):(toast('TERKIRIM'),$(t).value='')};tk('#rs','request','#rq');tk('#hs','masalah','#hq');
 if($('#dv'))$('#dv').onclick=()=>go('dev')}
async function upd(o){const {data,error}=await sb.from('users').update(o).eq('username',me.username).select().single();if(error)throw error;me=data;localStorage.am_user=JSON.stringify(me)}
// INBOX (tombol PESAN)
async function inbox(v){const {data}=await sb.from('inbox').select('*').or(`to_user.eq.${me.username},to_user.eq.ALL`).order('created_at',{ascending:false}).limit(40);
 v.innerHTML=`<div class="card"><h2>PESAN</h2>${(data||[]).map(m=>`<div class="it"><small><b>${m.to_user=='ALL'?'PENGUMUMAN':'BALASAN DEV'}</b> · ${hm(m.created_at)}</small>${esc(m.text)}</div>`).join('')||'<div class="it">Belum ada pesan.</div>'}</div>`}
// DEV
async function dev(v){if(me.role!='DEV')return go('home');const [{count:u},{data:t}]=await Promise.all([sb.from('users').select('*',{count:'exact',head:true}),sb.from('tickets').select('*').order('created_at',{ascending:false}).limit(30)]);
 const today=(t||[]).filter(x=>new Date(x.created_at).toDateString()==new Date().toDateString()).length;
 v.innerHTML=`<div class="card"><h2>MENU DEV</h2><div class="row"><div class="it"><b>TOTAL USER</b><br>${u}</div><div class="it"><b>REQUEST HARI INI</b><br>${today}</div></div></div>
 <div class="card"><h2 style="font-size:20px">PENGUMUMAN</h2><textarea id="an" rows="2"></textarea><button class="btn y full" id="as">KIRIM KE SEMUA</button></div>
 <div class="card"><h2 style="font-size:20px">GANTI BANNER.MP4</h2><input type="file" id="bf" accept="video/mp4"></div>
 <div class="card"><h2 style="font-size:20px">ADD DEV</h2><input id="du" placeholder="username target"><button class="btn b full" id="ds">CARI &amp; ADD</button></div>
 <div class="card"><h2 style="font-size:20px">PESAN &amp; PERMINTAAN USER</h2>${(t||[]).map(x=>`<div class="it"><small><b>${x.kind.toUpperCase()}</b> · ${esc(x.name)} (@${esc(x.username)})</small>${esc(x.text)}<input data-r="${x.username}" data-id="${x.id}" placeholder="balas..." style="margin-top:8px;padding:6px"></div>`).join('')}</div>`;
 $('#as').onclick=async()=>{const {error}=await sb.from('inbox').insert({to_user:'ALL',text:$('#an').value});error?fail():toast('TERKIRIM')};
 $('#bf').onchange=async e=>{try{const url=await up(e.target.files[0],'banner/banner.mp4');await sb.from('settings').upsert({key:'banner',value:url+'?v='+Date.now()});toast('BANNER DIGANTI')}catch{fail()}};
 $('#ds').onclick=async()=>{const {data:x}=await sb.from('users').select('username').eq('username',$('#du').value.trim().toLowerCase()).maybeSingle();if(!x)return toast('USERNAME TIDAK DITEMUKAN');await sb.from('users').update({role:'DEV'}).eq('username',x.username);toast('DEV BARU DITAMBAHKAN')};
 v.querySelectorAll('[data-r]').forEach(i=>i.onkeydown=async e=>{if(e.key=='Enter'&&i.value){await sb.from('inbox').insert({to_user:i.dataset.r,text:i.value});toast('BALASAN TERKIRIM');i.value=''}})}
// MUSIK
async function loadPl(){try{pl=await (await fetch('music/playlist.json')).json()}catch{pl=[]}}
function mp(){const a=$('#au'),t=pl[ti];modal(`<h2>MUSIK</h2><div class="it"><b>${t?esc(t.title):'Belum ada lagu'}</b></div><div class="row"><button class="btn w" id="pv">&lt;</button><button class="btn y" id="pp">${a.paused?'PUTAR':'JEDA'}</button><button class="btn w" id="nx">&gt;</button></div><button class="btn b full" id="ad">+ TAMBAH MP3</button><input type="file" id="mf" accept="audio/mpeg,audio/*" multiple hidden><button class="btn w full" onclick="modal()">TUTUP</button>`);
 const play=i=>{if(!pl.length)return;ti=(i+pl.length)%pl.length;a.src=pl[ti].file;a.play();mp()};a.onended=()=>play(ti+1);
 $('#pv').onclick=()=>play(ti-1);$('#nx').onclick=()=>play(ti+1);$('#pp').onclick=()=>{if(!a.src)return play(0);a.paused?a.play():a.pause();mp()};
 $('#ad').onclick=()=>$('#mf').click();$('#mf').onchange=e=>{[...e.target.files].forEach(f=>pl.push({title:f.name,file:URL.createObjectURL(f)}));mp()}}
$('#mus').onclick=mp;
if(me)enter();
