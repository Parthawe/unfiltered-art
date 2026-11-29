import assert from 'node:assert/strict';
export async function checkArtworkViewer(page,url,{screenshots=false}={}){
 for(const width of [320,390,1440]){
  await page.setViewportSize({width,height:844});
  await page.goto(url('en/stories/anna-atkins-blueprints/'));
  await page.waitForFunction(()=>document.documentElement.dataset.artworkViewer==='ready');
  const trigger=page.locator('a.artwork-link').first();
  await trigger.scrollIntoViewIfNeeded();
  const before=await page.evaluate(()=>scrollY);
  await trigger.focus();await page.keyboard.press('Enter');
  const viewer=page.getByRole('dialog',{name:'A closer look'});await viewer.waitFor();
  await page.waitForFunction(()=>document.querySelector('.artwork-viewer img').naturalWidth>0);
  assert.match(await viewer.innerText(),/Anna Atkins/);assert.match(await viewer.innerText(),/CC0/);
  assert.ok(await viewer.getByRole('link',{name:'Open image file'}).getAttribute('href'));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.ok(await viewer.evaluate(node=>node.contains(document.activeElement)));
  await viewer.getByRole('button',{name:'Zoom in',exact:true}).click();
  assert.equal(await viewer.getByRole('button',{name:'Fit to screen'}).getAttribute('aria-pressed'),'true');
  const stage=viewer.getByRole('region');
  assert.ok(await stage.evaluate(node=>node.scrollWidth>node.clientWidth||node.scrollHeight>node.clientHeight));
  await viewer.getByRole('button',{name:'Fit to screen'}).click();
  if(screenshots&&[390,1440].includes(width))await page.screenshot({path:`.data/qa/artwork-viewer-${width}.png`});
  await page.keyboard.press('Escape');await viewer.waitFor({state:'hidden'});
  assert.equal(await trigger.evaluate(node=>node===document.activeElement),true);
  assert.ok(Math.abs(await page.evaluate(()=>scrollY)-before)<4,'reading position restored');
  await page.keyboard.press('Enter');await viewer.waitFor();await viewer.getByRole('button',{name:'Close',exact:true}).click();await viewer.waitFor({state:'hidden'});
 }
 const failure='**/artworks/39329.jpg';await page.route(failure,route=>route.abort());
 await page.goto(url('en/stories/shiva-movement-in-metal/'));await page.waitForFunction(()=>document.documentElement.dataset.artworkViewer==='ready');
 await page.locator('a.artwork-link').first().click();
 await page.getByRole('dialog').getByText(/The image could not load/).waitFor();
 assert.equal(await page.getByRole('button',{name:'Zoom in',exact:true}).isDisabled(),true);
 await page.keyboard.press('Escape');await page.unroute(failure);
}
