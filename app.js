const setup=document.querySelector('#setup'),plan=document.querySelector('#plan'),fps=document.querySelector('#fps'),result=plan.querySelector('[role=status]')
function clearTest(){
  plan.hidden=true
  fps.reset()
  result.textContent=''
}
setup.oninput=setup.onreset=clearTest
setup.onsubmit=e=>{
  e.preventDefault()
  const {cpu,gpu,res}=setup.elements
  plan.hidden=false
  plan.querySelector('strong').textContent=[cpu.value.trim()||'Your CPU',gpu.value.trim()||'Your GPU',res.value].join(' · ')
  const pixels=['1440 × 810','1920 × 1080','2880 × 1620'][res.selectedIndex]
  document.querySelector('#step').textContent='Disable frame caps, V-Sync, upscaling and frame generation. Replay the same 30 seconds twice at native resolution, then twice at 75% render scale ('+pixels+'). Keep other settings fixed. Enter average base FPS for each run.'
  plan.querySelector('h2').focus()
  plan.scrollIntoView({block:'center'})
}
fps.oninput=()=>result.textContent=''
fps.onsubmit=e=>{
  e.preventDefault()
  const [a,b,c,d]=Array.from(fps.querySelectorAll('input'),x=>x.valueAsNumber)
  const change=(c+d-a-b)/2
  result.textContent='Average FPS: '+((a+b)/2).toFixed(2)+' native vs '+((c+d)/2).toFixed(2)+' at reduced scale ('+(change>0?'+':'')+change.toFixed(2)+' FPS). '+(Math.min(c,d)>Math.max(a,b)?'Both reduced runs were faster. Repeat to confirm, then check GPU usage at native resolution and try lighter effects.':Math.max(c,d)<Math.min(a,b)?'Reduced scale ran slower. Check temperatures and background work, then repeat in reverse order.':'The ranges overlap. This test is inconclusive. Check frame caps and the busiest CPU core, then repeat.')
}
