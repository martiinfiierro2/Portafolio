// Español e inglés: direcciones, botón de idioma, textos sin traducir y espacio en la cabecera.
// Con el portfolio en http://127.0.0.1:5174: playwright-cli run-code --filename=scripts/qa/portfolio-idioma.js
async page => {
  const base='http://127.0.0.1:5174',errors=[],spanish=[],layout=[];
  let checks=0;
  const check=(ok,name)=>{checks++;if(!ok)throw Error(name);};
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  const routes=['/','/proyectos','/proyectos/m4rket','/proyectos/monitorizacion-sistemas-distribuidos','/sobre-mi','/contacto','/no-existe'];
  const english=route=>route==='/'?'/en':`/en${route}`;
  // El nombre del Hero va letra a letra: los textos de un carácter no cuentan.
  // Nombres propios y textos de botones de las apps, que se citan en español a propósito.
  const allowed=/Martín|Vigía|“[^”]+”|ES, ver en español/g;
  const suspicious=/[áéíóúñ¿¡«»]|\b(el|la|los|las|de|del|una|con|para|que|desde|Proyectos?|Captura|Abrir|Cerrar|Ver|Datos)\b/;
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.setViewportSize({width:1440,height:900});
  for(const route of routes){
    await page.goto(base+route,{waitUntil:'networkidle'});
    check(await page.locator('html').getAttribute('lang')==='es',`${route}: lang es`);
    const title=await page.title();
    await page.locator('.language').click();
    await page.waitForURL(base+english(route));
    await page.locator('main h1').waitFor();
    check(await page.locator('html').getAttribute('lang')==='en',`${route}: lang en`);
    if(!route.includes('/proyectos/'))check(await page.title()!==title,`${route}: título traducido`);
    if(route==='/proyectos/m4rket')await page.getByRole('tab',{name:'Administration',exact:true}).click();
    const texts=await page.evaluate(()=>{
      const found=[document.title,document.querySelector('meta[name=description]').content];
      const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      while(walker.nextNode())found.push(walker.currentNode.data);
      document.querySelectorAll('[aria-label],[alt],[aria-roledescription]').forEach(e=>found.push(e.getAttribute('aria-label')??'',e.getAttribute('alt')??'',e.getAttribute('aria-roledescription')??''));
      return [...new Set(found.map(text=>text.trim()).filter(Boolean))];
    });
    texts.filter(text=>text.length>1&&suspicious.test(text.replace(allowed,''))).forEach(text=>spanish.push(`${route}: ${text}`));
    await page.locator('.language').click();
    await page.waitForURL(base+route);
    checks++;
  }
  check(spanish.length===0,`Textos en español en /en:\n${spanish.join('\n')}`);

  // Navegar dentro de /en conserva el idioma, también con la transición de portada y con «atrás».
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(`${base}/en/proyectos`,{waitUntil:'networkidle'});
  await page.waitForTimeout(900);
  await page.mouse.move(400,500);
  await page.locator('[data-project=m4rket] .project-card-title').hover();
  await page.locator('.project-card.is-active .project-card-link').click();
  await page.waitForURL(`${base}/en/proyectos/m4rket`);
  await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-project-transition'));
  check(await page.locator('.project-image-flight,.project-transition-outgoing').count()===0,'Transición limpia');
  check(await page.getByRole('heading',{name:'What I did'}).count()===1,'Ficha en inglés');
  await page.goBack();await page.waitForURL(`${base}/en/proyectos`);
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.locator('.menu-dialog').getByRole('link',{name:'About me'}).click();
  await page.waitForURL(`${base}/en/sobre-mi`);checks++;

  // La cabecera cabe en todos los anchos, en ambos idiomas.
  for(const width of [320,360,390,760,820,1024,1440])for(const route of ['/','/en','/en/proyectos/m4rket','/en/sobre-mi']){
    await page.setViewportSize({width,height:844});
    await page.goto(base+route,{waitUntil:'networkidle'});
    const result=await page.evaluate(()=>{
      const box=selector=>document.querySelector(selector)?.getBoundingClientRect();
      const items=[...document.querySelectorAll('.header > .wordmark, .header-actions > *')].map(e=>e.getBoundingClientRect());
      return {scroll:document.documentElement.scrollWidth-innerWidth,overlap:items.some((r,i)=>i&&r.left<items[i-1].right-.5),outside:items.some(r=>r.right>innerWidth||r.left<0),narrow:box('.language').width};
    });
    if(result.scroll>0||result.overlap||result.outside||result.narrow<39)layout.push(`${width} ${route} ${JSON.stringify(result)}`);
    checks++;
  }
  check(layout.length===0,`Cabecera:\n${layout.join('\n')}`);
  check(errors.length===0,`Errores: ${errors.join(' | ')}`);
  return {checks};
}
