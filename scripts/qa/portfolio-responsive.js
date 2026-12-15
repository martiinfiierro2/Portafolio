async page => {
  const base='http://127.0.0.1:5174',rows=[],failures=[],errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const routes=[['inicio','/'],['proyectos','/proyectos'],['sobre-mi','/sobre-mi'],['contacto','/contacto'],['m4rket','/proyectos/m4rket'],['administracion','/proyectos/m4rket','Administración'],['monitorizacion','/proyectos/monitorizacion-sistemas-distribuidos']];
  await page.emulateMedia({reducedMotion:'reduce'});
  for(const width of [320,390,600,760,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:width<=760?844:900});
    for(const [name,path,area] of routes) {
      await page.goto(base+path,{waitUntil:'networkidle'});
      if(area)await page.getByRole('tab',{name:area,exact:true}).click();
      await page.evaluate(()=>document.fonts.ready);
      for(const theme of ['light','dark']) {
        if(await page.getByRole('switch').getAttribute('aria-checked')!==(theme==='dark'?'true':'false'))await page.getByRole('switch').click();
        await page.locator('img:not([loading="lazy"])').evaluateAll(es=>Promise.all(es.map(e=>e.decode())));
        const m=await page.evaluate(()=>{
          const h=document.querySelector('main h1'),r=h.getBoundingClientRect(),c=getComputedStyle(h);
          const textHeight=r.height-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom)-parseFloat(c.borderTopWidth)-parseFloat(c.borderBottomWidth);
          return {overflow:document.documentElement.scrollWidth>innerWidth,headingLines:Math.round(textHeight/parseFloat(c.lineHeight)),headingClipped:r.x<0||r.right>innerWidth,menu:getComputedStyle(document.querySelector('.menu-toggle')).display!=='none',accordionClipped:[...document.querySelectorAll('.vertical-col-title')].some(e=>{const title=e.getBoundingClientRect(),card=e.closest('.project-item').getBoundingClientRect();return title.y<card.y||title.bottom>card.bottom;})};
        });
        if(m.overflow||m.headingLines>2||m.headingClipped||!m.menu||m.accordionClipped)failures.push({width,name,theme,...m});
        rows.push({width,name,theme,...m});
        if([390,1440].includes(width)) {await page.evaluate(()=>{document.activeElement?.blur();scrollTo({top:0,behavior:'instant'});});await page.screenshot({path:`output/qa/conciso-${name}-${width}-${theme}.png`,animations:'disabled'});}
      }
    }
  }
  for(const viewport of [{width:1366,height:640},{width:1198,height:590},{width:320,height:568}]) {
    await page.setViewportSize(viewport);await page.goto(base,{waitUntil:'networkidle'});
    const m=await page.locator('main h1').evaluate(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,overflow:document.documentElement.scrollWidth>innerWidth};});
    if(m.x<0||m.right>viewport.width||m.y<0||m.bottom>viewport.height||m.overflow)failures.push({shortViewport:viewport,...m});
    rows.push({shortViewport:viewport,...m});
  }
  for(const viewport of [{width:320,height:740},{width:390,height:844},{width:844,height:390},{width:820,height:1180}]) {
    const context=await page.context().browser().newContext({viewport,isMobile:true,hasTouch:true});const phone=await context.newPage();await phone.goto(base+'/proyectos');
    if(await phone.evaluate(()=>document.documentElement.scrollWidth>innerWidth))failures.push({touch:viewport,overflow:true});await context.close();
  }
  if(failures.length||errors.length)throw Error(JSON.stringify({failures,errors}));
  return {result:'passed',checks:rows.length,touchContexts:4,failures,errors};
}
