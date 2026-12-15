// Run with Playwright CLI against the compiled Vigía preview on port 24512.
// Only browser fixtures are used: no real database or process is contacted.
async page => {
  const base = 'http://127.0.0.1:24512';
  const output = '.local/vigia-media';
  const nodes = [], replies = {};
  const positions = [
    [[52,6],[64,-22],[25,55],[0,20],[-28,25],[30,105]],
    [[48,-112],[65,-145],[15,-90],[-10,-77],[-42,-68],[-13,-37]],
  ];
  for (let group=1; group<=2; group++) {
    const types=['Controlador Main','Controlador Subs','Balanceador Main','Balanceador Subs','Procesador','Procesador'];
    const names=['CM','CS','BM','BS','P','Q'];
    const ports=types.map((_,i)=>25000+group*100+i);
    const url=i=>'http://127.0.0.1:'+ports[i];
    const processors=[4,5].map(i=>({name:names[i]+group,url:url(i),capacity:100,load:50,preference:1,AYACOUNT:3,AYAUID:''}));
    types.forEach((type,i)=>{
      const node={id:group*100+i,nombre:names[i]+group,tipo_nodo:type,url:'http://127.0.0.1',puerto:String(ports[i]),latitud:positions[group-1][i][0],longitud:positions[group-1][i][1],visible:true,tiempo:null,orden:i};
      nodes.push(node);
      replies[node.id]={UID:'portfolio-demo',Type:'REPLY',Operation:'RESULT',Data:{UID:0,internalConfig:{port:ports[i],type:i===1||i===3?'subs':'main',name:node.nombre,urlMain:i===3?url(2):'',urlBalancerMain:url(2),urlBalancerSubs:url(3),urlCoordinatorlMain:i===1?url(0):'',urlCoordinatorMain:url(0),urlCoordinatorSubs:url(1),capacity:100,preference:1},processorsList:processors,balancerList:processors,balancerSubsActive:false,coordinatorSubsActive:false,receivedMessages:0,receivedRate:0}};
    });
  }
  const pageErrors=[];
  page.on('pageerror',error=>pageErrors.push(error.message));
  await page.setViewportSize({width:1440,height:900});
  await page.emulateMedia({colorScheme:'light',reducedMotion:'reduce'});
  await page.route('**/assets/theme/config.json',async route=>{
    const response=await route.fetch(), config=await response.json();
    config.espera.valor=60000;
    config.debugProxy=true;
    await route.fulfill({json:config});
  });
  await page.route('**/api/**',route=>{
    const pathname=new URL(route.request().url()).pathname;
    const debug=pathname.match(/\/nodo\/(\d+)\/debug$/);
    const single=pathname.match(/\/nodo\/(\d+)$/);
    if(debug) return route.fulfill({json:replies[Number(debug[1])]});
    if(single) return route.fulfill({json:{ok:true,nodo:nodes.find(n=>n.id===Number(single[1]))}});
    if(route.request().method()==='PATCH') return route.fulfill({json:{ok:true}});
    let visible=nodes;
    const search=pathname.match(/\/nodos\/(.+)$/);
    if(search) visible=nodes.filter(n=>(n.nombre+' '+n.tipo_nodo).toLowerCase().includes(decodeURIComponent(search[1]).toLowerCase()));
    return route.fulfill({json:{ok:true,nodos:visible}});
  });
  // The label belongs to the capture, not to the application or its source code.
  const label=async()=>page.evaluate(()=>{
    if(document.getElementById('portfolio-demo-label')) return;
    const badge=document.createElement('span');
    badge.id='portfolio-demo-label';
    badge.textContent='Datos de demostración';
    badge.style.cssText='position:fixed;bottom:15px;left:50%;transform:translateX(-50%);z-index:10000;pointer-events:none;padding:4px 10px;background:#fff;color:#526579;border:1px solid #dce3e9;border-radius:4px;font:10px/1.4 Inter,system-ui,sans-serif;';
    document.body.append(badge);
  });
  const settle=async()=>{
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(550);
    await label();
  };
  const screenshot=async name=>{
    await settle();
    await page.screenshot({path:output+'/'+name+'.png'});
  };
  await page.goto(base+'/grafo');
  await page.waitForFunction(()=>document.querySelector('.monitor-count')?.textContent.includes('12 / 12'));
  await screenshot('grafo');
  await page.getByRole('link',{name:'Mapa',exact:true}).click();
  await page.locator('.leaflet-container').waitFor();
  await page.waitForFunction(()=>{
    const tiles=[...document.querySelectorAll('.leaflet-tile')];
    return tiles.length>0&&tiles.every(image=>image.complete&&image.naturalWidth>0);
  },{},{timeout:20000});
  await screenshot('mapa');
  await page.getByRole('link',{name:'Catálogo',exact:true}).click();
  await page.getByText('12 fichas',{exact:true}).waitFor();
  await screenshot('catalogo');
  await page.getByRole('button',{name:'Boton para visualizar',exact:true}).first().click();
  await page.locator('.node-detail .node-status-online').waitFor();
  await screenshot('detalle');
  await page.getByRole('button',{name:'Cerrar detalle',exact:true}).click();
  if(pageErrors.length) throw Error(pageErrors.join('\n'));
  return {viewport:{width:1440,height:900},captures:['grafo','mapa','catalogo','detalle'],nodes:nodes.length,groups:2,expectedLinks:10,capturedAt:new Date().toISOString(),pageErrors};
}
