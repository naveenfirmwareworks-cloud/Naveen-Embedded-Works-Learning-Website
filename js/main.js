const nav=document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click',()=>nav.classList.toggle('open'));

const modal=document.getElementById('searchModal');
const input=document.getElementById('searchInput');
const results=document.getElementById('searchResults');
const searchable=[
  ['Embedded C','volatile, const, pointers, memory and bit operations.','#learn'],
  ['STM32 Bare-Metal','Register-level driver development and Cortex-M3 projects.','#projects'],
  ['SPI','Clock, CPOL, CPHA, registers and driver implementation.','#learn'],
  ['CAN','Frames, arbitration, bit timing and automotive communication.','#docs'],
  ['UART','Baud rate, TX/RX, registers and debugging.','#learn'],
  ['AURIX / TC3xx','QSPI, EVADC, timers and automotive MCU concepts.','#docs'],
  ['BMS','Battery management system embedded concepts.','#projects'],
  ['ARM Cortex-M','CPU, NVIC, exceptions, memory and debugging.','#learn']
];
function openSearch(){modal.classList.add('open');input.focus();renderResults('')}
function renderResults(q){
  const term=q.toLowerCase();
  const found=searchable.filter(x=>(x[0]+' '+x[1]).toLowerCase().includes(term)).slice(0,6);
  results.innerHTML=found.map(x=>`<a class="result" href="${x[2]}"><b>${x[0]}</b><small>${x[1]}</small></a>`).join('') || '<div class="result"><small>No matching topic yet.</small></div>';
}
document.getElementById('searchBtn').addEventListener('click',openSearch);
document.getElementById('closeSearch').addEventListener('click',()=>modal.classList.remove('open'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open')});
input.addEventListener('input',e=>renderResults(e.target.value));
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('open');if(e.key==='/'&&document.activeElement!==input){e.preventDefault();openSearch()}});

document.getElementById('themeBtn').addEventListener('click',()=>{
  const light=document.body.classList.toggle('light');
  document.getElementById('themeBtn').textContent=light?'☀':'☾';
});
