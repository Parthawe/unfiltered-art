import assert from 'node:assert/strict';
export async function checkReaderResilience(browser,url,{staticReader=false,screenshots=false}={}){
 const key='unfiltered-art:saved:v1',slug='hokusai-beyond-the-thumbnail';
 const context=await browser.newContext({viewport:{width:390,height:844}}),story=await context.newPage(),list=await context.newPage();
 try{
  await story.goto(url(`en/stories/${slug}/`));await list.goto(url('en/my-reading/'));await list.getByText(/No saved articles yet/).waitFor();
  await story.getByRole('button',{name:'Save for later',exact:true}).click();await list.locator('.list-story').waitFor({timeout:3000});assert.equal(await list.locator('.list-story').count(),1);
  await list.getByRole('button',{name:'Saved',exact:true}).click();await story.getByRole('button',{name:'Save for later',exact:true}).waitFor({timeout:3000});await list.getByText(/No saved articles yet/).waitFor();
  await story.evaluate(({key,slug})=>localStorage.setItem(key,JSON.stringify(['missing-story',slug,slug,42])),{key,slug});await list.locator('.list-story').waitFor();assert.equal(await list.locator('.list-story').count(),1);
  await list.getByRole('button',{name:'Saved',exact:true}).click();assert.deepEqual(await list.evaluate(key=>JSON.parse(localStorage.getItem(key)),key),[]);
  await story.getByRole('button',{name:'Save for later',exact:true}).click();await list.locator('.list-story').waitFor();await story.evaluate(()=>localStorage.clear());await list.getByText(/No saved articles yet/).waitFor({timeout:3000});
  console.log('Passed: saving, removing and clearing propagate across tabs; stale and duplicate identifiers are removed');
  await list.goto(url('en/latest/?section=invalid'));await list.getByRole('searchbox').fill(' Hokusai ');await list.waitForFunction(()=>document.querySelectorAll('.list-story').length===1);assert.match(await list.locator('.list-story').innerText(),/Hokusai/);
  await list.evaluate(()=>{const u=new URL(location.href);u.search='?q=Anna%20Atkins';history.pushState(null,'',u);window.dispatchEvent(new PopStateEvent('popstate'))});await list.waitForFunction(()=>document.querySelector('input[type=search]').value==='Anna Atkins');assert.match(await list.locator('.list-story').innerText(),/Atkins/);
  await list.goBack();await list.waitForFunction(()=>document.querySelector('input[type=search]').value===' Hokusai ');assert.match(await list.locator('.list-story').innerText(),/Hokusai/);
  console.log('Passed: invalid section recovery, whitespace search and same-document history restoration');
 }finally{await context.close()}
 const denied=await browser.newContext({viewport:{width:390,height:844}});await denied.addInitScript(()=>{window.__readingGet=Storage.prototype.getItem;Object.defineProperty(Storage.prototype,'getItem',{configurable:true,value(){throw new DOMException('Blocked','SecurityError')}})});
 const page=await denied.newPage();
 try{
  await page.goto(url('en/my-reading/'));await page.getByRole('heading',{name:'Your reading list could not be opened'}).waitFor();assert.equal(await page.getByText(/No saved articles yet/).count(),0);assert.ok(await page.getByRole('link',{name:'Browse the journal',exact:true}).isVisible());assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(screenshots)await page.screenshot({path:'.data/qa/saved-storage-unavailable-mobile.png',fullPage:true});
  await page.evaluate(()=>Object.defineProperty(Storage.prototype,'getItem',{configurable:true,value:window.__readingGet}));await page.getByRole('button',{name:'Try loading saved reading again'}).click();await page.getByText(/No saved articles yet/).waitFor();
  await page.goto(url(`en/stories/${slug}/`));await page.getByRole('button',{name:'Save for later',exact:true}).click();await page.locator('.save-feedback').filter({hasText:'Allow site storage'}).waitFor();assert.equal(await page.getByRole('button',{name:'Saved',exact:true}).count(),0);
  console.log('Passed: denied storage has an explicit error, recovery and honest save feedback');
 }finally{await denied.close()}
 if(staticReader){
  const failed=await browser.newContext({viewport:{width:1440,height:1000}});let block=true;await failed.route('**/reader-corpus.json',route=>block?route.abort():route.continue());const page=await failed.newPage();
  try{await page.goto(url('en/latest/'));await page.locator('[data-reader-load-error]').waitFor();if(screenshots)await page.screenshot({path:'.data/qa/reader-tools-unavailable-desktop.png',fullPage:true});assert.ok(await page.getByRole('searchbox').isDisabled());assert.ok(await page.locator('.list-story h2 a').first().isVisible());block=false;await page.getByRole('button',{name:'Reload reading tools'}).click();await page.waitForFunction(()=>!document.querySelector('input[type=search]').disabled);await page.getByRole('searchbox').fill('Hokusai');await page.waitForFunction(()=>document.querySelectorAll('.list-story').length===1);assert.equal(await page.locator('[data-reader-load-error]').count(),0);console.log('Passed: failed static corpus disables unavailable tools, preserves reading and reloads successfully')}finally{await failed.close()}
 }
}
