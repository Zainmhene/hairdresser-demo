const {chromium}=require('playwright'),fs=require('fs');(async()=>{const [,,k,n]=process.argv;const jobs=[];for(const l of ['ar','en'])for(let f=0;f<672;f++)jobs.push([l,f]);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const P={};
for(const [l,f] of jobs){if(f%n!=k)continue;const o=`fr/${l}/${String(f).padStart(4,'0')}.jpg`;if(fs.existsSync(o))continue;
if(!P[l]){for(const q in P){await P[q].close();delete P[q]}P[l]=await b.newPage({viewport:{width:1080,height:1920}});await P[l].goto(`http://127.0.0.1:8124/v2/index.html?lang=${l}`);await P[l].waitForFunction('window.ready',{timeout:120000})}
await P[l].evaluate(t=>seek(t),f/30);const d=await P[l].screenshot({type:'jpeg',quality:96});fs.writeFileSync(o+'.tmp',d);fs.renameSync(o+'.tmp',o)}await b.close()})()
