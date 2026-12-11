const panelButtons={about:document.getElementById('aboutToggle'),work:document.getElementById('workToggle')};
let activePanel=null,returnFocus=null;
function closePanel(){if(!activePanel)return;document.getElementById(activePanel).hidden=true;panelButtons[activePanel].setAttribute('aria-expanded','false');activePanel=null;document.body.classList.remove('panel-open');if(returnFocus)returnFocus.focus()}
function openPanel(name){if(activePanel===name){closePanel();return}if(activePanel)closePanel();returnFocus=panelButtons[name];activePanel=name;document.getElementById(name).hidden=false;panelButtons[name].setAttribute('aria-expanded','true');document.body.classList.add('panel-open');document.querySelector('#'+name+' .panel-close').focus()}
Object.keys(panelButtons).forEach(name=>panelButtons[name].addEventListener('click',()=>openPanel(name)));
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',closePanel));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&activePanel)closePanel()});
