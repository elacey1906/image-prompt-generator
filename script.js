'use strict';
const $=id=>document.getElementById(id);
const library={
'Art style':['Vector illustration','Stained glass illustration','Graphic novel illustration','Dark fantasy illustration','Cinematic realism','Photorealism','Ink illustration','Layered papercut'],
'Linework':['Extra-thick connected black outlines','Heavy solid-black ink','Thin black linework','Minimal interior detail','Bold contour lines'],
'Color':['Large flat color blocks','Limited color palette','Deep black negative space','White focal highlights','Black and gold','Green and gold','Crimson and garnet','Orange red and gold','Ice blue and white','Monochromatic'],
'Lighting':['Backlit illumination','Dramatic lighting','Ambient lighting','Rim lighting','High contrast','Soft diffused light'],
'Atmosphere':['Ominous','Mysterious','Majestic','Eerie fog','Dark fantasy','Stormy','Serene'],
'Composition':['Centered subject','Symmetrical composition','Layered foreground and background','Clear silhouette','Full body portrait','Environmental composition'],
'Camera':['Eye level','Wide shot','Close-up','Low angle','Overhead','Over-the-shoulder'],
'Production':['8×8 shadow box design','Large connected shapes suitable for cutting','Printable stained glass design','Minimal disconnected details','Landscape cinematic storyboard','Consistent character design']};
const signature={'Art style':['Vector illustration'],'Linework':['Extra-thick connected black outlines','Heavy solid-black ink','Minimal interior detail'],'Color':['Large flat color blocks','Deep black negative space'],'Composition':['Centered subject','Clear silhouette']};
const presets={
'Custom':{},
'Ice God Arts signature':{fields:signature,exclude:'Gradients, marbling, tiny disconnected details'},
'Shadow box stained glass':{fields:{...signature,'Art style':['Stained glass illustration'],'Lighting':['Backlit illumination'],'Production':['8×8 shadow box design','Large connected shapes suitable for cutting','Printable stained glass design','Minimal disconnected details']},exclude:'Gradients, thin outlines, tiny disconnected details'},
'Watchman':{subject:'Watchtower and symbolic eyes, left eye clock, right eye compass',fields:{...signature,Color:['Black and gold','Deep black negative space'],Atmosphere:['Mysterious','Stormy']}},
'Elahel':{subject:'Mighty tree, vines, rivers and temple motifs',fields:{...signature,Color:['Green and gold'],Atmosphere:['Majestic']}},
'Royal Bloodline':{subject:'Regal African American monarch, crown, scepter and throne',fields:{...signature,Composition:['Symmetrical composition'],Atmosphere:['Majestic']}},
'Webb':{subject:'Spider and geometric web, stars, moon and musical notes',fields:signature},
'Forged by Fire':{subject:'Hammer and anvil, furnace and lava cracks',fields:{...signature,Color:['Orange red and gold'],Lighting:['High contrast']}},
'Halyard':{subject:'Sailing ship, compass, lighthouse and stormy seas',fields:{...signature,Atmosphere:['Stormy']}},
'Forte / Fortress':{subject:'Fortress gates, watchtowers, crimson banner and lightning',fields:{...signature,Color:['Crimson and garnet']}},
'Evil World':{subject:'An ordinary environment transformed into an eerie dark fantasy setting',fields:{'Art style':['Dark fantasy illustration'],'Linework':['Bold contour lines'],Atmosphere:['Ominous','Eerie fog','Mysterious'],Lighting:['Dramatic lighting']},ratio:'16:9'}};
for(const name of Object.keys(presets)){const o=document.createElement('option');o.textContent=name;$('preset').append(o);}
for(const [group,values] of Object.entries(library)){const field=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=group;field.append(legend);const grid=document.createElement('div');grid.className='choices';for(const value of values){const label=document.createElement('label');const input=document.createElement('input');input.type=group==='Camera'?'radio':'checkbox';input.name=group;input.value=value;label.append(input,document.createTextNode(' '+value));grid.append(label);}field.append(grid);$('fields').append(field);}
function apply(fields){for(const input of $('fields').querySelectorAll('input'))input.checked=(fields[input.name]||[]).includes(input.value);}
function generate(){const parts=[$('subject').value.trim()];for(const group of Object.keys(library)){const values=[...$('fields').querySelectorAll('input:checked')].filter(i=>i.name===group).map(i=>i.value);if(values.length)parts.push(values.join(', '));}parts.push($('extra').value.trim());const exclude=$('exclude').value.trim();let prompt=parts.filter(Boolean).join(', ');if($('platform').value==='Midjourney'){prompt+=(prompt?' ':'')+'--ar '+$('ratio').value;if(exclude)prompt+=' --no '+exclude;}else{prompt+=(prompt?'. ':'')+'Aspect ratio '+$('ratio').value+'.';if(exclude)prompt+=' Avoid: '+exclude+'.';}$('prompt').value=prompt;$('status').textContent='Prompt generated.';}
$('preset').onchange=()=>{const p=presets[$('preset').value];apply(p.fields||{});if(p.subject)$('subject').value=p.subject;$('exclude').value=p.exclude||'';$('ratio').value=p.ratio||'1:1';generate();};
$('fields').onchange=()=>{$('preset').value='Custom';};
$('generate').onclick=generate;
$('random').onclick=()=>{const fields={};for(const group of ['Art style','Color','Lighting','Atmosphere','Composition','Camera']){const values=library[group];fields[group]=[values[Math.floor(Math.random()*values.length)]];}apply(fields);$('preset').value='Custom';generate();};
$('reset').onclick=()=>{apply({});$('preset').value='Custom';$('subject').value='';$('extra').value='';$('exclude').value='';$('ratio').value='1:1';$('platform').value='General';$('prompt').value='';$('status').textContent='Reset.';};
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText($('prompt').value);$('status').textContent='Copied.';}catch{$('prompt').focus();$('prompt').select();$('status').textContent='Copy the highlighted prompt manually.';}};
$('preset').value='Ice God Arts signature';$('preset').onchange();