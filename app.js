'use strict';

// Local design preview. No API calls, account creation, or booking submission.
const paths = {
  pin:'<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  chevron:'<path d="m7 10 5 5 5-5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  store:'<path d="M4 10v11h16V10M3 3h18l1 6a3 3 0 0 1-5 2 3 3 0 0 1-5 0 3 3 0 0 1-5 0 3 3 0 0 1-5-2ZM9 21v-7h6v7M7 3l-1 6m6-6v6m5-6 1 6"/>',
  tool:'<path d="M14 6a5 5 0 0 0-6 6L2.5 17.5a2.8 2.8 0 0 0 4 4L12 16a5 5 0 0 0 6-6l-3 3-4-4 3-3Z"/>',
  heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  message:'<path d="M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4Z"/><path d="M8 10h8m-8 4h5"/>',
  water:'<path d="M3 11h18M5 11V8a3 3 0 0 1 3-3h6m0-3v6m-3-6h6M19 11v4h-6v-4M16 18c-4 4 4 4 0 0Z"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-8Z"/>',
  air:'<rect x="2" y="4" width="20" height="10" rx="3"/><path d="M6 10h12M7 17v3m5-3v5m5-5v3M17 7h1"/>',
  chair:'<path d="M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6M4 10a2 2 0 0 1 2 2v3h12v-3a2 2 0 1 1 4 0v6H2v-6a2 2 0 0 1 2-2ZM5 18v3m14-3v3"/>',
  clean:'<path d="m15 3-5 10m-4-1 8 4-3 6H2l4-10ZM5 19l2-4m3 5 1-3M18 9v6m-3-3h6M6 3v4M4 5h4"/>',
  paint:'<rect x="3" y="3" width="14" height="6" rx="2"/><path d="M17 6h4v7H10v3M8 16h4v6H8Z"/>',
  appliance:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 7h16M7 5h1m3 0h1"/><circle cx="12" cy="14" r="4"/><path d="M8 14c3-3 5 3 8 0"/>',
  bug:'<ellipse cx="12" cy="13" rx="5" ry="7"/><path d="m9 6-2-3m8 3 2-3M7 10H3m14 0h4M7 14H2m15 0h5M8 18l-4 3m12-3 4 3M12 7v13"/>',
  window:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h18M6 7l2-2m-2 5 4-4"/>',
  ceiling:'<path d="m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  leaf:'<path d="M20 3C4 0 0 12 9 17c10 5 13-8 11-14ZM4 22 16 9M9 17V9m0 8h8"/>',
  pool:'<path d="M3 19c3-4 5 4 9 0s6 4 9 0M3 23c3-4 5 4 9 0s6 4 9 0M6 15V5a2 2 0 0 1 4 0m4 10V5a2 2 0 0 1 4 0M6 8h8m-8 5h8"/>',
  tile:'<path d="M3 3h18v18H3ZM3 12h18M12 3v18M3 3l9 9 9-9M3 21l9-9 9 9"/>',
  lock:'<rect x="4" y="10" width="16" height="12" rx="3"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 15v3"/>',
  shield:'<path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Z"/><path d="M12 7c-6 7-3 10 0 10s6-3 0-10Z"/>',
  wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0"/><circle cx="12" cy="20" r="1"/>',
  tank:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0M4 17c0 4 16 4 16 0"/>',
  metal:'<path d="M3 3h18v18H3ZM7 3v18m5-18v18m5-18v18M3 8h18M3 16h18"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]||paths.tool}</svg>`;}
function paintIcons(root=document){root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const categories=[
  {id:'plumbing',name:'Plumbing',icon:'water',group:'repair',color:'#e2eff4',ink:'#387791',terms:'tap leak leaky dripping pipe drain bathroom kitchen toilet sink',items:['Leaking taps & pipes','Blocked sinks & drains','Bathroom fittings']},
  {id:'electrical',name:'Electrical',icon:'bolt',group:'repair',color:'#fff0cf',ink:'#a27822',terms:'power wiring socket lighting lamp switch',items:['Sockets & switches','Lights & fixtures','Electrical fault inspection']},
  {id:'ac',name:'Air conditioning',icon:'air',group:'repair',color:'#e3ecee',ink:'#487d85',terms:'ac freon central cooling ventilation filter',items:['AC cleaning & maintenance','Cooling fault inspection','Central air conditioning']},
  {id:'carpentry',name:'Carpentry',icon:'chair',group:'repair',color:'#f5e4d8',ink:'#9a6741',terms:'wood furniture bed wardrobe cupboard cabinet assembly',items:['Furniture repair & assembly','Doors & cabinets','Custom carpentry enquiry']},
  {id:'cleaning',name:'Cleaning',icon:'clean',group:'care',color:'#eae5f4',ink:'#80659e',terms:'normal deep cleaning sofa mattress move dust',items:['Regular home cleaning','Deep cleaning','Move-in / move-out cleaning']},
  {id:'painting',name:'Painting & repairs',icon:'paint',group:'improve',color:'#e8eddb',ink:'#738442',terms:'civil wall paint plaster cracks decorating',items:['Interior painting','Wall repairs & preparation','Civil repair enquiry']},
  {id:'appliances',name:'Appliance repair',icon:'appliance',group:'repair',color:'#e3eeed',ink:'#4b817c',terms:'washing machine fridge refrigerator oven cooker dishwasher',items:['Washing machines','Refrigerators','Ovens & kitchen appliances'],proposed:true},
  {id:'pests',name:'Pest control',icon:'bug',group:'care',color:'#f6e7dc',ink:'#a46e47',terms:'insect bug cockroach ant mosquito rodent',items:['Household pest inspection','Insect treatment enquiry','Rodent control enquiry']},
  {id:'windows',name:'Doors & windows',icon:'window',group:'repair',color:'#e3ecf5',ink:'#597a9f',terms:'glass sliding shutter hinge aluminium aluminum screen',items:['Aluminum doors & windows','Hinges & sliding tracks','Window repair enquiry']},
  {id:'gypsum',name:'Gypsum & ceilings',icon:'ceiling',group:'improve',color:'#f0e9df',ink:'#8a765c',terms:'board ceiling partition false plasterboard',items:['Gypsum board installation','Ceiling repairs','Partitions & finishing']},
  {id:'gardens',name:'Gardens',icon:'leaf',group:'care',color:'#e4eedb',ink:'#61814c',terms:'gardening lawn plants irrigation trim',items:['Garden maintenance','Plant care','Irrigation enquiry']},
  {id:'pools',name:'Pool care',icon:'pool',group:'care',color:'#e0eef4',ink:'#4a819a',terms:'swimming pool filter pump',items:['Pool cleaning','Pool maintenance','Pool equipment inspection']},
  {id:'flooring',name:'Floors & tiles',icon:'tile',group:'improve',color:'#efe8dc',ink:'#8e7654',terms:'floor tile ceramic grout parquet marble',items:['Tile repairs','Grouting','Flooring installation enquiry'],proposed:true},
  {id:'locks',name:'Locks & security',icon:'lock',group:'repair',color:'#ece8f1',ink:'#7d6d90',terms:'locksmith key lock security',items:['Lock replacement','Lock repair','Home security fittings'],proposed:true},
  {id:'waterproofing',name:'Damp & leaks',icon:'shield',group:'repair',color:'#e2eeeb',ink:'#4f8276',terms:'roof damp waterproofing moisture sealing balcony',items:['Damp inspection','Roof waterproofing enquiry','Bathroom sealing'],proposed:true},
  {id:'technology',name:'Home technology',icon:'wifi',group:'repair',color:'#e5eaf3',ink:'#63799c',terms:'wifi router internet smart home intercom camera',items:['Home Wi-Fi setup','Smart-home setup','Intercom & device installation'],proposed:true},
  {id:'water',name:'Tanks & pumps',icon:'tank',group:'care',color:'#e1f0f0',ink:'#477f85',terms:'water tank pump pressure filter heater',items:['Water tank cleaning','Pump inspection','Water filter maintenance'],proposed:true},
  {id:'metalwork',name:'Metalwork',icon:'metal',group:'improve',color:'#e8ebe7',ink:'#6a7c62',terms:'iron steel gate railing welding metal',items:['Gates & railings','Metal repairs','Welding enquiry'],proposed:true}
];

const state={filter:'all',query:'',expanded:false,location:'',intent:'account',selectedCategory:null,role:'customer',offering:'both',authMode:'register',problem:''};
const $=s=>document.querySelector(s);
const sheet=$('#sheet');
let returnFocus=null;
let toastTimer;

function renderCategories(){
  const matching=categories.filter(c=>(state.filter==='all'||c.group===state.filter)&&state.query.toLowerCase().trim().split(/\s+/).every(word=>`${c.name} ${c.terms} ${c.items.join(' ')}`.toLowerCase().includes(word)));
  const visible=state.expanded||state.query||state.filter!=='all'?matching:matching.slice(0,6);
  $('#categoryGrid').innerHTML=visible.map(c=>`<button class="category-card" data-category="${c.id}" style="--tile:${c.color};--tile-ink:${c.ink}" aria-label="Explore ${c.name}"><span class="category-icon">${icon(c.icon)}</span><span class="category-name">${c.name}</span></button>`).join('');
  $('#emptySearch').hidden=matching.length!==0;
  $('#searchStatus').textContent=`${matching.length} categories found. ${visible.length} shown.`;
  const all=$('#allCategories');all.hidden=!!state.query||state.filter!=='all';
  all.innerHTML=state.expanded?`Show fewer categories ${icon('chevron')}`:`Explore all ${categories.length} categories ${icon('plus')}`;
  all.setAttribute('aria-expanded',String(state.expanded));
}
function show(content){
  if(!sheet.open)returnFocus=document.activeElement;
  $('#sheetContent').innerHTML=content;
  paintIcons(sheet);
  if(!sheet.open)sheet.showModal();
  sheet.scrollTop=0;
  $('#closeSheet').focus();
}
function close(){sheet.close();}
sheet.addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus();});
sheet.addEventListener('click',e=>{if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}});
$('#closeSheet').addEventListener('click',close);
function toast(message){clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,4500);}
function openLocation(){
  show(`<span class="sheet-icon">${icon('pin')}</span><h2>Help, closer to home.</h2><p class="intro">Choose the neighbourhood you’re browsing for. You can change it whenever you need.</p><form id="locationForm"><label class="field-label" for="area">City or neighbourhood</label><input class="field" id="area" name="area" placeholder="e.g. Maadi, Cairo" maxlength="60" value="${escapeHTML(state.location)}" autocomplete="off" required><p class="sheet-caption">An area is enough for now. No full address needed.</p><button class="primary-button sheet-full" type="submit">Use this area ${icon('check')}</button></form><p class="preview-note">This preview remembers your area only while this page is open. Provider coverage hasn’t been connected yet.</p>`);
  $('#locationForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#area').value.trim();if(!value){$('#area').setCustomValidity('Please enter a city or neighbourhood.');$('#area').reportValidity();return;}state.location=value;$('#locationLabel').textContent=value;close();toast(`Browsing for ${value}`);});
  $('#area').addEventListener('input',()=>$('#area').setCustomValidity(''));
}
function openCategory(id){
  const category=categories.find(c=>c.id===id);if(!category)return;
  state.selectedCategory=category;state.intent='service';
  show(`<span class="sheet-icon" style="background:${category.color};color:${category.ink}">${icon(category.icon)}</span><h2>${category.name}</h2><p class="intro">A little attention makes a big difference. Explore help with:</p><ul class="service-list">${category.items.map(item=>`<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul><button class="primary-button sheet-full" id="requestService">Request help ${icon('tool')}</button><p class="preview-note">${category.proposed?'Suggested category for review. ':''}Preview only. Services, provider coverage and prices are not live.</p>`);
  $('#requestService').addEventListener('click',()=>{state.role='customer';openAccount();});
}
function openProblem(){
  state.intent='problem';state.selectedCategory=null;
  show(`<span class="sheet-icon">${icon('message')}</span><h2>What’s happening at home?</h2><p class="intro">Tell us what needs attention. A short description is a great place to start.</p><form id="problemForm"><label class="field-label" for="problem">Describe the problem</label><textarea class="field" id="problem" minlength="8" maxlength="500" required placeholder="For example: the kitchen tap keeps dripping, even when it’s closed.">${escapeHTML(state.problem)}</textarea><button class="primary-button sheet-full" type="submit">Continue</button></form><p class="preview-note">Use an example for this preview. No request will be sent.</p>`);
  $('#problemForm').addEventListener('submit',e=>{e.preventDefault();const value=$('#problem').value.trim();if(value.length<8){$('#problem').setCustomValidity('Please add a little more detail (at least 8 characters).');$('#problem').reportValidity();return;}state.problem=value;state.role='customer';openAccount();});
  $('#problem').addEventListener('input',()=>$('#problem').setCustomValidity(''));
}
function openBusiness(){state.intent='business';state.role='business';state.selectedCategory=null;openAccount();}
function openAccount(){
  const returning=state.authMode==='signin';
  const context=state.intent==='service'?`Continue with your ${state.selectedCategory.name.toLowerCase()} request.`:state.intent==='problem'?'Your problem description is kept while you continue.':state.intent==='business'?'Your services and your products, together in one place.':'Choose how you’d like to use Contigoo.';
  show(`${state.intent==='service'||state.intent==='problem'?'<button class="back-button" id="backToIntent">Back to your request</button>':''}<span class="sheet-icon">${icon('user')}</span><h2>${returning?'Welcome back.':'Make yourself at home.'}</h2><p class="intro">${escapeHTML(context)}</p><div class="account-tabs" role="group" aria-label="Account access"><button data-mode="register" aria-pressed="${!returning}">Create account</button><button data-mode="signin" aria-pressed="${returning}">Sign in</button></div><p class="field-label">${returning?'Preview your workspace':'How will you use Contigoo?'}</p><div class="sheet-options"><button class="option" data-role="customer" aria-pressed="${state.role==='customer'}">${icon('home')}<span><strong>Customer</strong><small>Get help at home and shop for products.</small></span></button><button class="option" data-role="business" aria-pressed="${state.role==='business'}">${icon('store')}<span><strong>Business / provider</strong><small>Offer services, sell products, or do both.</small></span></button></div><div id="offeringFields" ${state.role==='business'?'':'hidden'}><p class="field-label">What do you offer?</p><div class="offer-options" role="group" aria-label="Business offerings">${['services','products','both'].map(v=>`<button data-offering="${v}" aria-pressed="${state.offering===v}">${v[0].toUpperCase()+v.slice(1)}</button>`).join('')}</div><p class="sheet-caption">Services and products share one business account.</p></div><button class="primary-button sheet-full" id="continueAccount">Preview this journey</button><p class="preview-note">Account-flow preview only. Sign-in and registration are not connected. No personal information is collected or account created.</p>`);
  $('#backToIntent')?.addEventListener('click',()=>state.intent==='service'?openCategory(state.selectedCategory.id):openProblem());
  sheet.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{state.authMode=b.dataset.mode;openAccount();}));
  sheet.querySelectorAll('[data-role]').forEach(b=>b.addEventListener('click',()=>{state.role=b.dataset.role;sheet.querySelectorAll('[data-role]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('#offeringFields').hidden=state.role!=='business';}));
  sheet.querySelectorAll('[data-offering]').forEach(b=>b.addEventListener('click',()=>{state.offering=b.dataset.offering;sheet.querySelectorAll('[data-offering]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}));
  $('#continueAccount').addEventListener('click',openJourneyPreview);
}
function openJourneyPreview(){
  const business=state.role==='business';
  const next=business?(state.offering==='both'?'Your business profile, services and product catalogue will share one workspace.':state.offering==='services'?'Your business profile and service listings will live in one workspace.':'Your business profile and product catalogue will live in one workspace.'):(state.intent==='service'?`After signing in, you would continue your ${state.selectedCategory.name.toLowerCase()} request.`:state.intent==='problem'?'After signing in, you would continue with the problem you described.':'After signing in, you would be able to manage service requests and product orders.');
  show(`<div class="preview-complete"><span class="sheet-icon">${icon(business?'store':'home')}</span><h2>${business?'One business. More possibilities.':'Your home, in good hands.'}</h2><p class="intro">${escapeHTML(next)}</p><p class="preview-note">This is the end of this design-preview journey. No account, booking, product listing or order has been created.</p><button class="primary-button sheet-full" id="backHome">Back to exploring</button></div>`);
  $('#backHome').addEventListener('click',close);
}
function goServices(){document.getElementById('services').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});$('#serviceSearch').focus({preventScroll:true});}
$('#locationButton').addEventListener('click',openLocation);
$('#findHelp').addEventListener('click',goServices);
$('#navServices').addEventListener('click',goServices);
$('#navHome').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
$('#navBusiness').addEventListener('click',openBusiness);
$('#joinBusiness').addEventListener('click',openBusiness);
$('#navAccount').addEventListener('click',()=>{state.intent='account';state.selectedCategory=null;state.role='customer';openAccount();});
$('#describeProblem').addEventListener('click',openProblem);
$('#serviceSearch').addEventListener('input',e=>{state.query=e.target.value;renderCategories();});
$('#categoryGrid').addEventListener('click',e=>{const button=e.target.closest('[data-category]');if(button)openCategory(button.dataset.category);});
$('#allCategories').addEventListener('click',()=>{state.expanded=!state.expanded;renderCategories();});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{state.filter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});renderCategories();}));
$('#clearSearch').addEventListener('click',()=>{state.query='';state.filter='all';$('#serviceSearch').value='';document.querySelector('[data-filter="all"]').click();$('#serviceSearch').focus();});
paintIcons();renderCategories();
