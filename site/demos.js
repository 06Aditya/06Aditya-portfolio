const $=id=>document.getElementById(id), modal=document.querySelector('dialog');
const svg=body=>'<svg aria-hidden="true" viewBox="0 0 480 210">'+body+'</svg>';
const rect=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const label=(x,y,value,color,size=14)=>`<text font-family="monospace" font-size="${size}" text-anchor="middle" x="${x}" y="${y}" fill="${color}">${value}</text>`;
const orange='#fb5a20',black='#1c201e',white='#f7f6ef';
function bridge(offset){
 return svg(rect(70,42,340,126,'#d4d7ce')+rect(87,59,306,92,'none').replace('fill','stroke="#555" stroke-dasharray="6 4" fill')+
 `<g transform="translate(${offset} 0)">`+rect(119,72,180,66,orange)+Array.from({length:17},(_,i)=>rect(126+10*i,75,2,60,'#da4915')).join('')+rect(299,81,16,48,black)+rect(311,70,50,70,black,9)+rect(335,76,17,58,white)+rect(313,64,8,82,black)+'</g>'+[87,393].map(x=>rect(x,28,2,154,orange)+label(x,21,'+',black,20)).join(''))
}
const nodes=[[68,119],[147,48],[164,159],[245,97],[309,42],[339,153],[405,88]];
const graph=svg([[0,1],[0,2],[1,2],[1,3],[2,3],[2,5],[3,4],[3,5],[3,6],[4,6],[5,6]].map(([a,b])=>`<path d="M${nodes[a]} L${nodes[b]}" stroke="#aaa"/>`).join('')+nodes.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===3?25:14}" fill="${i%2?orange:white}"/>`).join(''));
const bars=svg([40,80,62,93,70,110,131,95,146].map((v,i)=>rect(76+i*38,178-v,27,v,i===8?orange:black)).join(''));
const plate=svg(rect(104,56,272,98,white,10)+rect(112,64,256,82,black)+rect(115,67,250,76,white)+label(240,117,'DEMO 042',black,39)+[91,389].map(x=>rect(x,44,3,122,orange)).join(''));
const films=[['Arrival','Sci-fi,Drama,First contact'],['Contact','Sci-fi,Drama,First contact'],['Interstellar','Sci-fi,Drama,Space'],['The Martian','Sci-fi,Space,Survival'],['Gravity','Space,Drama,Survival'],['Apollo 13','History,Space,Survival'],['The Imitation Game','History,Drama,Biography']];
const projects=[
 ['Vehicle alignment','Jetson Orin · Computer vision','I built a vision pipeline that checks whether a truck is fully on a weighbridge before weighing starts.',bridge(-12),()=>{
 $('demo').innerHTML='<p>Move the truck inside the dashed boundary. The front and rear both need to clear the sensors.</p><div class="stage"></div><label>Truck position<input type="range" min="-100" max="100" value="-63"></label><output></output>';
 const slider=modal.querySelector('input');
 (slider.oninput=()=>{const x=Number(slider.value);modal.querySelector('.stage').innerHTML=bridge(x);result(x < -32?'Move forward →':x>32?'← Reverse':'Aligned · Ready to weigh')})();
 }],
 ['Vehicle access control','Edge AI · Authorization','I automated dealership entry and exit logging by checking vehicle IDs against access permissions at the gate.',plate,()=>{
 let inside=new Set(),events=[];
 $('demo').innerHTML='<p>Scan a registered or unknown vehicle. Scan the same ID twice to log its exit.</p><label>Vehicle ID<select><option>DEMO 042</option><option>DEMO 017</option><option>UNKNOWN</option></select></label><button class="primary">Scan plate →</button><output>Gate closed</output><div class="stage">No scans yet</div>';
 modal.querySelector('.primary').onclick=()=>{const v=modal.querySelector('select').value;let action='Denied';
 if(v!=='UNKNOWN'){if(inside.delete(v))action='Exit';else{inside.add(v);action='Entry'}}
 events.unshift(v+' · '+action);result(action==='Denied'?'Access denied · Unknown ID':action+' allowed · On site: '+inside.size);
 modal.querySelector('.stage').innerHTML=events.slice(0,4).join('<br>')}
 }],
 ['Movie recommendations','Graph neural networks · Flask','My recommender combines user–movie interactions with content similarity. Try the content-based step with a small film catalogue.',graph,()=>{
 choice('Choose a film',films.map(f=>f[0]),i=>{
 const tags=films[i][1].split(',');
 const ranked=films.filter(f=>f!==films[i]).map(([name,v])=>[name,tags.filter(t=>v.split(',').includes(t))]).sort((a,b)=>b[1].length-a[1].length);
 return '<p>Ranked by shared tags. This example leaves out the trained graph model.</p>'+ranked.slice(0,3).map(([name,m])=>'<p><strong style="font-size:19px">'+name+'</strong>'+m.length+'/3 · '+m.join(', ')+'</p>').join('')
 })
 }],
 ['Operations chatbot','LLaMA 3 · RAG · SQL','I built a chatbot that translates operations questions into SQL. Explore the queries behind three common production reports.',bars,()=>{
 const rows=[3280,2970,2510];
 choice('Ask about today’s shifts',['How many bags were tracked?','Which shift handled the most bags?','What was the average per shift?'],i=>{
 const total=rows.reduce((a,b)=>a+b,0);
 const sql=['SUM(bags)','shift, bags','AVG(bags)'][i];
 return '<div class="stage">Morning 3,280 · Evening 2,970 · Night 2,510</div><output>'+[total+' bags','Morning · '+Math.max(...rows)+' bags',total/3+' bags'][i]+'</output><pre>SELECT '+sql+' FROM shifts\nWHERE day = CURRENT_DATE'+(i===1?'\nORDER BY bags DESC LIMIT 1':'')+'</pre><p>Preset queries show the SQL the assistant would generate. The browser calculates each answer locally.</p>'
 })
 }]
];
function result(t){modal.querySelector('output').textContent=t}
function choice(question,options,answer){
 $('demo').innerHTML='<label>'+question+'<select>'+options.map(o=>'<option>'+o+'</option>').join('')+'</select></label><div aria-live="polite" id="answer"></div>';
 let select=modal.querySelector('select');(select.onchange=()=>$('answer').innerHTML=answer(select.selectedIndex))()
}
projects.forEach(([name,tools,description,art,run])=>{
 const card=document.createElement('div');card.className='card';
 card.innerHTML='<div class="art">'+art+'</div><small>'+tools+'</small><h3>'+name+'</h3><p>'+description+'</p><button class="primary" aria-label="Try '+name+' demo">Try demo <span>↗</span></button>';
 card.querySelector('button').onclick=()=>{$('title').textContent=name;run();modal.showModal()};
 $('items').append(card)
});
$('close').onclick=()=>modal.close();
