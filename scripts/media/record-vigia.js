// Run immediately after capture-vigia.js in the same Playwright CLI session.
async page => {
  const path='.local/vigia-media/demo.webm';
  await page.screencast.start({path,size:{width:1440,height:900},fps:30});
  try {
    await page.getByRole('link',{name:'Grafo',exact:true}).click();
    await page.waitForTimeout(1700);
    const group=page.locator('monitor-toolbar label').filter({hasText:'Grupo'}).locator('select');
    await group.selectOption({label:'Grupo 1'});
    await page.waitForTimeout(1500);
    await page.getByRole('button',{name:'Acercar grafo',exact:true}).click();
    await page.waitForTimeout(1500);
    await group.selectOption('');
    await page.getByRole('button',{name:'Ajustar vista',exact:true}).click();
    await page.waitForTimeout(1500);
    await page.getByRole('link',{name:'Mapa',exact:true}).click();
    await page.locator('.leaflet-container').waitFor();
    await page.waitForTimeout(2200);
    await page.getByRole('button',{name:'Ajustar vista',exact:true}).click();
    await page.waitForTimeout(1800);
    await page.getByRole('link',{name:'Catálogo',exact:true}).click();
    const search=page.getByRole('searchbox',{name:'Buscar nodos',exact:true});
    await search.fill('CM1');
    await page.getByText('1 fichas',{exact:true}).waitFor();
    await page.waitForTimeout(1600);
    await page.getByRole('button',{name:'Boton para visualizar',exact:true}).first().click();
    await page.locator('.node-detail .node-status-online').waitFor();
    await page.waitForTimeout(2600);
    await page.getByRole('button',{name:'Cerrar detalle',exact:true}).click();
    await search.fill('');
    await page.waitForTimeout(1500);
    await page.getByRole('link',{name:'Grafo',exact:true}).click();
    await page.waitForTimeout(1500);
  } finally { await page.screencast.stop(); }
  return {path,description:'Grafo, filtros y zoom; mapa; catálogo, búsqueda y detalle. Datos simulados, sin acceso a base real.'};
}
