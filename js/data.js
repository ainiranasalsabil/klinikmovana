const $=s=>document.querySelector(s),KEY='movana1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const NAMES=['Sari Wulandari','Andi Pratama','Budi Hartono','Maya Putri','Rizky Saputra','Nina Lestari','Dimas Nugroho','Intan Permata','Fajar Hidayat','Rina Oktavia'];
const seed=()=>({p:NAMES.map((n,i)=>({id:i,n,tel:'0812-3456-78'+(10+i),goal:['Nyeri punggung bawah','Cedera lutut','Nyeri bahu','Nyeri leher'][i%4],nilai:i<3?{area:'Lumbal',nyeri:5,batas:'Sulit membungkuk',perlu:true}:null,plan:i<2?{tujuan:'Mengurangi nyeri',total:10,frek:'2x per minggu'}:null,sesi:i?[]:[{tgl:'2026-11-12',aksi:'Terapi manual',a:7,b:6,ex:[]},{tgl:'2026-11-16',aksi:'Terapi latihan',a:5,b:4,ex:['Peregangan berdiri (8 repetisi, 2 set, 1x/hari)']}]})),
j:NAMES.map((n,i)=>({id:i,pid:i,tgl:'2026-11-20',jam:String(9+i>>0).padStart(2,'0')+'.00',th:i%2?'Dewi':'Rani',r:'Ruang Terapi '+(i%3+1),s:'Terjadwal'}))});
let db;try{db=JSON.parse(localStorage.getItem(KEY))}catch(e){}db=db||seed();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){}};
const P=id=>db.p.find(x=>x.id==id),J=id=>db.j.find(x=>x.id==id);
