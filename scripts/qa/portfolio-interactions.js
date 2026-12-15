async page => {
  const base='http://127.0.0.1:5174',errors=[];let checks=0;
  const check=(ok,name)=>{checks++;if(!ok)throw Error(name);};
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/proyectos/m4rket',{waitUntil:'networkidle'});
  const capture=page.getByRole('button',{name:'Ampliar captura: Mapa 3D',exact:true});
  await capture.focus();await page.keyboard.press('Enter');await page.locator('.evidence-dialog[open]').waitFor();
  check((await page.locator('.evidence-dialog img').getAttribute('src')).endsWith('/app-mapa.png'),'Keyboard opens capture');
  await page.keyboard.press('ArrowRight');check((await page.locator('.evidence-dialog img').getAttribute('src')).endsWith('/app-pila.png'),'Arrow navigation');
  await page.keyboard.press('Escape');await page.waitForFunction(()=>!document.querySelector('.evidence-dialog').open&&document.body.style.overflow!=='hidden');
  check(await capture.evaluate(e=>e===document.activeElement),'Focus returned');
  const slowContext=await page.context().browser().newContext();const slow=await slowContext.newPage();
  let release;const blocked=new Promise(resolve=>{release=resolve;});
  await slow.route('**/app-lista.png',async route=>{await blocked;await route.continue();});
  await slow.goto(base+'/proyectos/m4rket',{waitUntil:'domcontentloaded'});
  await slow.locator('[data-capture="Lista de compra"]').scrollIntoViewIfNeeded();
  check(await slow.locator('.media-gallery').count()===1,'Slow image keeps gallery available');
  release();await slow.waitForFunction(()=>{const e=document.querySelector('img[src$="app-lista.png"]');return e?.complete&&e.naturalWidth>0;});
  await slowContext.close();
  const failureContext=await page.context().browser().newContext();const failure=await failureContext.newPage();let fail=true;
  await failure.route('**/app-producto.png',route=>fail?route.abort():route.continue());
  await failure.goto(base+'/proyectos/m4rket',{waitUntil:'domcontentloaded'});
  await failure.locator('[data-capture="Ficha de producto"]').scrollIntoViewIfNeeded();
  const retry=failure.getByRole('button',{name:'Reintentar captura: Ficha de producto',exact:true});await retry.waitFor();
  check(await failure.locator('.media-tile').count()===7,'Image failure retains other captures');
  fail=false;await retry.click();await failure.waitForFunction(()=>{const e=document.querySelector('img[src$="app-producto.png"]');return e?.complete&&e.naturalWidth>0;});await failureContext.close();
  // m4rket enlaza a su demo publicada y ya no tiene vídeo: el fallo de vídeo se prueba en Vigía.
  await page.goto(base+'/proyectos/monitorizacion-sistemas-distribuidos',{waitUntil:'networkidle'});
  let failVideo=true;await page.route('**/*.webm',route=>failVideo?route.abort():route.continue());
  check(await page.locator('video').count()===0,'Video not mounted initially');
  await page.getByRole('button',{name:'Reproducir vídeo',exact:true}).click();await page.getByRole('button',{name:'Reintentar vídeo',exact:true}).waitFor();
  failVideo=false;await page.getByRole('button',{name:'Reintentar vídeo',exact:true}).click();await page.waitForFunction(()=>document.querySelector('video')?.readyState>=2);await page.locator('video').evaluate(e=>e.pause());await page.unrouteAll({behavior:'ignoreErrors'});
  const context=await page.context().browser().newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const phone=await context.newPage();
  await phone.goto(base+'/proyectos/m4rket',{waitUntil:'networkidle'});await phone.getByRole('tab',{name:'Administración',exact:true}).tap();
  check(await phone.locator('.media-tile').count()===4,'Touch switches area');
  await phone.getByRole('button',{name:'Ampliar captura: Catálogo',exact:true}).tap();await phone.locator('.evidence-dialog[open]').waitFor();await phone.getByRole('button',{name:'Cerrar captura',exact:true}).tap();
  await context.close();check(errors.length===0,JSON.stringify(errors));
  return {result:'passed',checks,gallery:'keyboard and touch',slowImage:'independent loading',imageFailure:'retry passed',videoFailure:'retry passed',focus:'restored',errors};
}
