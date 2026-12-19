const SETTINGS = {
  phone: '',
  whatsapp: '919158900012',
  email: '',
  address: 'Pune',
  social: {
    instagram: 'https://www.instagram.com/paint.o.craft/',
    facebook: 'https://www.facebook.com/PaintOcraftFULLhouse/',
    linkedin: 'https://www.linkedin.com/in/vyomesh-shukla-b22b9b282/',
  },
  formEndpoint: '', // URL address the booking form is sent to
  showSampleReviews: false,
};

const REVIEWS = [
  {
    text: '…made the entire process smooth and hassle-free for us.',
    name: 'Vipul Sharma',
    source: 'Google review',
    rating: '5 stars',
    sample: false,
    c: '#d98a12',
    t: '#16181b',
  },
  {
    text: '…on time and without compromising on quality of work.',
    name: 'Avinash Gawade',
    source: 'Google review',
    rating: '5 stars',
    sample: false,
    c: '#0e6f78',
    t: '#fff',
  },
  {
    text: 'The work done by his team is really up to the mark and quick.',
    name: 'Jayshree Raipurkar',
    source: 'Google review',
    rating: '5 stars',
    sample: false,
    c: '#b3246a',
    t: '#fff',
  },
  {
    text: '…his work style, finishing, punctuality and professionalism is appreciable.',
    name: 'Achal',
    source: 'Google review',
    rating: '5 stars',
    sample: false,
    c: '#3f6b2c',
    t: '#fff',
  },
  {
    text: 'Value for money. Strongly recommended.',
    name: 'Rohini Dodia',
    source: 'Google review',
    rating: '5 stars',
    sample: false,
    c: '#b8482a',
    t: '#fff',
  },
];

{
const $=i=>document.getElementById(i);

// Render reviews and hide section + menu links only if no visible reviews remain
const wordsSec=$('words'),railEl=$('rail'),reviewLinks=[...document.querySelectorAll('a[href="#words"]')];
if(wordsSec){
  const visibleReviews=SETTINGS.showSampleReviews?REVIEWS:REVIEWS.filter(r=>!r.sample);
  if(!visibleReviews.length){
    wordsSec.hidden=true;
    reviewLinks.forEach(a=>{a.hidden=true});
  }else if(railEl){
    railEl.replaceChildren(...visibleReviews.map(r=>{
      const li=document.createElement('li');
      li.style.setProperty('--c',r.c||'#0e6f78');
      li.style.setProperty('--t',r.t||'#fff');
      const bq=document.createElement('blockquote');
      bq.textContent=r.text;
      const meta=document.createElement('div');
      const b=document.createElement('b');
      b.textContent=r.name;
      const span=document.createElement('span');
      span.textContent=r.source||[r.service,r.area].filter(Boolean).join(', ');
      meta.append(b,span);
      const pill=r.sample?'Sample':r.rating;
      if(pill){
        const em=document.createElement('em');
        em.textContent=pill;
        meta.append(em);
      }
      li.append(bq,meta);
      return li;
    }));
  }
}

// Booking form checks (name, 10-digit Indian mobile, inline errors, spam trap)
const form=$('book');
if(form){
  const nm=$('nm'),ph=$('ph'),ar=$('ar'),wb=$('wb'),said=$('said');
  const nmErr=$('nm-err'),phErr=$('ph-err'),submitBtn=form.querySelector('button[type="submit"]');
  const normalizeIndianMobile=raw=>{
    const cleaned=raw.replace(/[\s\-().]/g,'');
    return cleaned.replace(/^(?:\+91|91(?=\d{10}$)|0(?=\d{10}$))/,'');
  };
  const setFieldError=(input,errEl,msg)=>{
    if(errEl)errEl.textContent=msg;
    input.classList.toggle('is-invalid',Boolean(msg));
    if(msg)input.setAttribute('aria-invalid','true');
    else input.removeAttribute('aria-invalid');
  };
  nm.addEventListener('input',()=>setFieldError(nm,nmErr,''));
  ph.addEventListener('input',()=>setFieldError(ph,phErr,''));

  form.addEventListener('submit',async e=>{
    e.preventDefault();
    said.textContent='';
    said.classList.remove('is-err');

    if(wb&&wb.value.trim()){
      form.reset();
      return;
    }

    const name=nm.value.trim();
    const phoneRaw=ph.value.trim();
    const phone10=normalizeIndianMobile(phoneRaw);

    let firstBad=null;
    if(!name){
      setFieldError(nm,nmErr,'Please enter your name.');
      firstBad=nm;
    }else{
      setFieldError(nm,nmErr,'');
    }

    if(!phoneRaw){
      setFieldError(ph,phErr,'Please enter your 10-digit mobile number.');
      if(!firstBad)firstBad=ph;
    }else if(!/^[6-9]\d{9}$/.test(phone10)){
      setFieldError(ph,phErr,'Enter a valid 10-digit Indian mobile number (starting with 6–9).');
      if(!firstBad)firstBad=ph;
    }else{
      setFieldError(ph,phErr,'');
    }

    if(firstBad){
      firstBad.focus();
      return;
    }

    const endpoint=(SETTINGS.formEndpoint||'').trim();
    if(!endpoint){
      // no server: the booking goes out as a WhatsApp message that the visitor sends
      const area=ar?ar.value.trim():'',work=[...form.querySelectorAll('fieldset input[type="checkbox"]:checked')].map(c=>c.getAttribute('aria-label')||c.closest('label')?.textContent.trim()||c.id);
      const msg=['Hi Paintocraft, I would like to book a site visit.','Name: '+name,'Phone: '+phone10];
      if(area)msg.push('Area: '+area);
      if(work.length)msg.push('Work needed: '+work.join(', '));
      const url=`https://wa.me/${SETTINGS.whatsapp}?text=${encodeURIComponent(msg.join('\n'))}`;
      window.open(url,'_blank','noopener');
      const again=document.createElement('a');
      again.href=url;again.target='_blank';again.rel='noopener';again.textContent='Open WhatsApp again';
      said.replaceChildren('WhatsApp is opening with your details. Press Send there to finish your booking. ',again);
      return;
    }

    const services=[...form.querySelectorAll('fieldset input[type="checkbox"]:checked')].map(c=>c.getAttribute('aria-label')||c.id);
    const payload={name,phone:phone10,area:ar?ar.value.trim():'',services};

    submitBtn.disabled=true;
    submitBtn.setAttribute('aria-busy','true');
    try{
      const res=await fetch(endpoint,{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify(payload),
      });
      if(!res.ok)throw new Error('Request failed');
      said.textContent=`Thank you, ${name}. We have received your request and will contact you soon.`;
      form.reset();
    }catch(_){
      said.classList.add('is-err');
      said.textContent='Sorry, we could not send your request right now. Please try again in a moment.';
    }finally{
      submitBtn.disabled=false;
      submitBtn.removeAttribute('aria-busy');
    }
  });
}

// Mobile fixed bottom action bar (under 820px, shown after scrolling half a screen)
if(!document.getElementById('mob-bar')){
  const bar=document.createElement('nav');
  bar.id='mob-bar';
  bar.setAttribute('aria-label','Quick contact');
  bar.innerHTML='<a class="mob-call" href="tel:+919158900012">Call now</a><a class="mob-wa" href="https://wa.me/919158900012">WhatsApp</a>';
  document.body.appendChild(bar);
  const mq=window.matchMedia('(max-width: 820px)');
  const toggleBar=()=>{
    const show=mq.matches&&window.scrollY>window.innerHeight*0.5;
    bar.classList.toggle('show',show);
    bar.setAttribute('aria-hidden',show?'false':'true');
  };
  toggleBar();
  window.addEventListener('scroll',toggleBar,{passive:true});
  window.addEventListener('resize',toggleBar);
  mq.addEventListener?.('change',toggleBar);
}
}
