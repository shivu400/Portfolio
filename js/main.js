document.addEventListener('DOMContentLoaded',()=>{
  const overlay=document.getElementById('boot-overlay');
  const title=document.getElementById('title');
  const arc=document.querySelector('.arc');
  const uplinkForm=document.getElementById('uplink-form');
  const uplinkLog=document.getElementById('uplink-log');

  // Boot-up sequence timeline
  setTimeout(()=>{document.querySelector('.boot-text').textContent='Kernel: Core Modules Loaded';},900);
  setTimeout(()=>{document.querySelector('.boot-text').textContent='Initializing Visual Overlay';},1700);
  setTimeout(()=>{document.querySelector('.boot-text').textContent='Calibrating Arc Reactor';},2600);
  setTimeout(()=>{
    overlay.style.opacity='0';
    overlay.style.pointerEvents='none';
    setTimeout(()=>overlay.remove(),800);
    typewriter(title,'Engineering the Future.');
  },3600);

  // Typewriter effect
  function typewriter(el,text,delay=30){
    el.textContent='';
    let i=0;const t=setInterval(()=>{el.textContent+=text[i++];if(i>=text.length)clearInterval(t)},delay);
  }

  // Arc interaction: speed up spin on hover
  arc.addEventListener('mouseenter',()=>{arc.style.animationDuration='3s'});
  arc.addEventListener('mouseleave',()=>{arc.style.animationDuration='12s'});

  // Cursor glow that follows pointer
  const cursorGlow = document.createElement('div');
  cursorGlow.className='cursor-glow hidden';
  document.body.appendChild(cursorGlow);
  document.addEventListener('mousemove',(e)=>{
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
    cursorGlow.classList.remove('hidden');
  });
  document.addEventListener('mouseleave',()=>cursorGlow.classList.add('hidden'));

  // Particle background (lightweight)
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles;
  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight}
  window.addEventListener('resize',resize);resize();
  function initParticles(){particles=[];for(let i=0;i<80;i++){particles.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-0.5)*0.3,vy:(Math.random()-0.5)*0.3,r:Math.random()*1.6+0.6})}}
  initParticles();
  function tick(){ctx.clearRect(0,0,W,H);for(let p of particles){p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;ctx.beginPath();ctx.fillStyle='rgba(0,229,255,0.06)';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}requestAnimationFrame(tick)}
  tick();

  // HUD datapanel removed — no live stats to update

  // Schematic modal handling
  const modal = document.getElementById('schematic-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.schematic').forEach(s=>{
    s.addEventListener('click',()=>{
      const titleText = s.dataset.title || 'Schematic';
      // Provide per-project detailed content
      modalTitle.textContent = titleText;
      if(titleText.includes('RAG')){
        modalContent.innerHTML = `
          <p><strong>RAG-Based Policy Assistant — Architecture</strong></p>
          <ul>
            <li>Retriever: dense vector search (FAISS/Weaviate)</li>
            <li>Knowledge: encrypted vector store with metadata</li>
            <li>Composer: LangChain orchestrator + prompt templates</li>
            <li>Security: IAM, audit logs, and role-based access</li>
            <li>Observability: metrics + logs integrated into Grafana</li>
          </ul>
          <pre style="background:rgba(0,0,0,0.16);padding:8px;border-radius:6px;color:#9fdffd">Pipeline: Upload → Embed → Index → Retrieve → Synthesize</pre>
          <a class="action-btn" href="#" onclick="return false">View Repo</a>
        `;
      } else if(titleText.includes('Visa')){
        modalContent.innerHTML = `
          <p><strong>Visa Approval Prediction — Technical Summary & Showcase</strong></p>
          <video style="width:100%;max-height:400px;border-radius:8px;margin-bottom:12px;border:1px solid rgba(0,229,255,0.06)" controls>
            <source src="Visa Enhancement Using MLops.mp4" type="video/mp4">
            Your browser does not support the video tag.
          </video>
          <ul>
            <li>Feature Store backed by Parquet + Delta for reproducibility</li>
            <li>Models: Gradient Boosting + Explainable SHAP pipelines</li>
            <li>Deployment: CI/CD → Canary → A/B testing with model gating</li>
            <li>Monitoring: data drift detectors and alerting</li>
          </ul>
          <pre style="background:rgba(0,0,0,0.16);padding:8px;border-radius:6px;color:#9fdffd">Data → Feat. Store → Train → Validate → Deploy → Monitor</pre>
        `;
      } else {
        modalContent.innerHTML = `<p>Technical details for <strong>${titleText}</strong>.</p>`;
      }
      modal.setAttribute('aria-hidden','false');
    })
  });

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
  }
  modalClose.addEventListener('click',closeModal);
  modal.addEventListener('click',(ev)=>{if(ev.target===modal)closeModal();});
  document.addEventListener('keydown',(ev)=>{if(ev.key==='Escape')closeModal();});

  // Uplink terminal form
  // Uplink: store messages locally and optionally POST to an endpoint
  const UPLINK_ENDPOINT = ''; // set to your endpoint URL to enable server delivery

  function renderUplinkLog(){
    const data = JSON.parse(localStorage.getItem('uplink_messages')||'[]');
    if(!data.length){uplinkLog.textContent='> UPLINK: No transmissions recorded.';return}
    uplinkLog.textContent = data.slice(-6).reverse().map(p=>`> ${p.ts}\n> FROM: ${p.name} (${p.call||'N/A'})\n> ${p.message}\n> STATUS: ${p.status}`).join('\n\n');
  }

  uplinkForm.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const fd=new FormData(uplinkForm);
    const payload={name:fd.get('name'),call:fd.get('call'),message:fd.get('message'),ts:new Date().toISOString(),status:'STORED'};
    // save locally
    const existing = JSON.parse(localStorage.getItem('uplink_messages')||'[]');
    existing.push(payload);
    localStorage.setItem('uplink_messages',JSON.stringify(existing));
    renderUplinkLog();
    uplinkForm.reset();
    // try to send if endpoint configured
    if(UPLINK_ENDPOINT){
      try{
        const r = await fetch(UPLINK_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
        if(r.ok){
          payload.status='SENT';
        } else {payload.status='ERROR'}
      }catch(err){payload.status='ERROR'}
      // update last message status
      const arr = JSON.parse(localStorage.getItem('uplink_messages')||'[]');
      arr[arr.length-1]=payload;localStorage.setItem('uplink_messages',JSON.stringify(arr));renderUplinkLog();
    }
    // micro flash UI feedback
    uplinkLog.style.boxShadow='0 0 18px 3px rgba(0,229,255,0.12)';
    setTimeout(()=>uplinkLog.style.boxShadow='',800);
  });

  // initial render
  renderUplinkLog();

  // animate skill bars when visible
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.querySelectorAll('.bar-fill').forEach(b=>{
          const lvl = b.dataset.level||60; b.style.width = lvl + '%';
        })
      }
    })
  },{threshold:0.25});
  document.querySelectorAll('.module-card').forEach(c=>observer.observe(c));

  // resume button behavior (download actual resume)
  document.getElementById('download-resume').addEventListener('click',(e)=>{
    e.preventDefault();
    // link to actual resume PDF
    const url = 'Nagendra_resume (3).pdf';
    const a = document.createElement('a'); a.href = url; a.download = 'Nagendra_M.P_Resume.pdf'; a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove();
  });

  // waveform animation tied to uplink log updates
  function animateWave(){document.querySelectorAll('.wave').forEach((w,i)=>{w.classList.remove('animate');setTimeout(()=>w.classList.add('animate'),i*120)})}
  // trigger waveform when sending
  const originalSubmit = uplinkForm.querySelector('button[type="submit"]');
  uplinkForm.addEventListener('submit',()=>{animateWave();});

});
