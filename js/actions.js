const ACT={
 role:r=>{go(MENU[r][0][0])},out:()=>{location.href=ROOT+'index.html'},
 re:id=>go('buat',+id),
 cancel:id=>ask('Batalkan janji?','Janji '+esc(P(J(id).pid).n)+' akan dibatalkan.','Ya, batalkan',()=>{J(id).s='Batal';save();render();toast('Janji dibatalkan')},1),
 in:id=>ask('Konfirmasi check-in',esc(P(J(id).pid).n)+' sudah hadir?','Ya, check-in',()=>{J(id).s='Menunggu';save();render();toast('Check-in berhasil. Nomor antrean A-'+String(+id+1).padStart(3,'0'))}),
 noshow:id=>ask('Konfirmasi No-show','Tandai '+esc(P(J(id).pid).n)+' sebagai tidak hadir?','Ya, No-show',()=>{J(id).s='No-show';save();render();toast('Status No-show disimpan')},1),
 done:id=>{J(id).s='Selesai';save();render();toast('Layanan selesai')},
 nilai:id=>go('fnilai',+id),plan:id=>go('fplan',+id),lihat:id=>go('progres',+id),catat:id=>go('fsesi',+id),
 tutup:id=>ask('Tutup program?','Program '+esc(P(id).n)+' akan diakhiri.','Ya, tutup program',()=>{P(id).plan.tutup='Selesai';save();render();toast('Program ditutup')},1),
 addex:()=>{const d=$('#dlg');d.innerHTML=`<h2>Tambah latihan</h2><form id="fEx" class="grid">${field('Nama latihan','n','required')}${field('Instruksi','i','required')}${field('Repetisi','r','required min="1" value="10"','number')}${field('Set','s','required min="1" value="2"','number')}${field('Kali per hari','f','required min="1" value="2"','number')}<div class="row end"><button type="button" onclick="dlg.close()">Batal</button><button class="p">Simpan</button></div></form>`;d.showModal()}
};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go)go(d.go);else if(d.act)ACT[d.act](d.id);else if(d.f){filter=d.f;render()}});
document.addEventListener('input',e=>{
 if(e.target.id=='q'){q=e.target.value;const at=e.target.selectionStart;render();$('#q').focus();$('#q').setSelectionRange(at,at)}
 const f=e.target.form;
 if(f?.id=='fJanji'&&['tgl','th','r'].includes(e.target.name)){
  const {tgl,th,r,jam}=f.elements;
  const free=['08.00','09.00','10.00','11.00','13.00','14.00','15.00'].filter(t=>!db.j.some(j=>j.id!==arg&&!['Batal','No-show'].includes(j.s)&&j.tgl==tgl.value&&j.jam==t&&(j.th==th.value||j.r==r.value)));
  jam.innerHTML='<option value="">Pilih</option>'+(tgl.value&&th.value&&r.value?free.map(t=>`<option>${t}</option>`).join(''):'')}
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,fd=new FormData(f),v=Object.fromEntries(fd);
 if(f.id=='fEx'){ex.push(`${v.n} (${v.r} repetisi, ${v.s} set, ${v.f}x/hari): ${v.i}`);$('#exl').innerHTML=ex.map(t=>`<li>${esc(t)}</li>`).join('');$('#dlg').close();return}
 if(f.id=='fJanji'){
  let pid=arg!=null?J(arg).pid:v.pid;
  if(v.nama){pid=db.p.length;db.p.push({id:pid,n:v.nama,tel:v.tel,goal:v.goal||'-',nilai:null,plan:null,sesi:[]})}
  const data={pid:+pid,tgl:v.tgl,jam:v.jam,th:v.th,r:v.r,s:'Terjadwal'};
  arg!=null?Object.assign(J(arg),data):db.j.push({id:db.j.length,...data});
  save();go('jadwal');toast('Janji tersimpan')}
 if(f.id=='fNilai'){P(arg).nilai={...v,perlu:v.perlu=='1'};save();go('nilai');toast('Penilaian awal disimpan')}
 if(f.id=='fPlan'){const iv=fd.getAll('iv');if(!iv.length)return toast('Pilih minimal satu jenis intervensi');P(arg).plan={...v,total:+v.total,iv};save();go('program');toast('Rencana terapi disimpan')}
 if(f.id=='fSesi'){P(arg).sesi.push({...v,a:+v.a,b:+v.b,ex:[...ex]});save();go('catatan');toast('Catatan sesi disimpan')}
});
const need={fnilai:P,fplan:P,progres:P,fsesi:P}[page];
if((need&&!need(arg))||(page=='fplan'&&!P(arg).nilai)||(page=='fsesi'&&!P(arg).plan))go({fnilai:'nilai',fplan:'program',progres:'catatan',fsesi:'catatan'}[page]);
else{render();let t;try{t=sessionStorage.getItem('toast');sessionStorage.removeItem('toast')}catch(e){}if(t)toast(t)}
