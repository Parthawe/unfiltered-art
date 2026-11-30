import assert from 'node:assert/strict';
export async function checkReaderRecovery(page,url,{staticReader=false,collect=false}={}){
 const failures=[];
 async function check(name,run){try{await run();console.log('Passed: '+name)}catch(error){if(!collect)throw error;failures.push(name+': '+error.message.split('\n')[0]);}}
 await check('guide retains filters on reload and guide navigation',async()=>{
  await page.goto(url('en/'));await page.getByLabel('Exhibition city',{exact:true}).selectOption('Brussels');
  assert.equal(new URL(page.url()).searchParams.get('city'),'Brussels');
  await page.locator('.guide-note a').click();
  await page.waitForFunction(()=>document.querySelector('[data-guide-city]')?.value==='Brussels',{},{timeout:3000});
  assert.equal(await page.locator('[data-guide-list] article').count(),1);
  await page.reload();await page.waitForFunction(()=>document.querySelector('[data-guide-city]')?.value==='Brussels',{},{timeout:3000});
  await page.locator('[data-guide-list] h3 a').first().click();await page.waitForURL(/\/en\/stories\/kanal-brussels-opening\/?$/);await page.goBack();await page.waitForFunction(()=>document.querySelector('[data-guide-city]')?.value==='Brussels',{},{timeout:3000});assert.equal(await page.locator('[data-guide-list] article').count(),1);
  await page.getByLabel('Exhibition medium',{exact:true}).selectOption('Textiles');
  await page.getByRole('button',{name:'Reset exhibition filters'}).click();
  assert.equal(new URL(page.url()).searchParams.has('city'),false);assert.equal(new URL(page.url()).searchParams.has('medium'),false);
 });
 await check('correction request retains the article URL',async()=>{
  await page.goto(url('en/stories/anna-atkins-blueprints/'));
  await page.getByRole('link',{name:staticReader?'Prepare a correction':'Request a correction',exact:true}).click();
  const input=page.locator('input[name=target]');
  await page.waitForFunction(()=>Boolean(document.querySelector('input[name=target]')?.value),{},{timeout:3000});
  const target=new URL(await input.inputValue());assert.ok(target.pathname.endsWith('/en/stories/anna-atkins-blueprints/'));
  assert.equal(target.origin,new URL(url('en/')).origin);
  if(staticReader)assert.ok(target.pathname.startsWith(new URL(url('en/')).pathname.replace(/en\/$/,'')));
 });
 await check('invalid filter and correction parameters recover safely',async()=>{
  await page.goto(url('en/on-view/?city=unknown&medium=unknown'));await page.locator('[data-guide-list] article').first().waitFor();assert.equal(await page.getByLabel('Exhibition city',{exact:true}).inputValue(),'All cities');assert.equal(await page.getByLabel('Exhibition medium',{exact:true}).inputValue(),'All media');assert.equal(await page.locator('[data-guide-list] article').count(),5);
  await page.goto(url('en/corrections/?target=javascript%3Aalert(1)'));assert.equal(await page.locator('input[name=target]').inputValue(),'');
 });
 await check('comparison warns about duplicate articles and recovers',async()=>{
  await page.goto(url('en/compare/'));const selects=page.locator('.comparison-grid select');
  await selects.nth(0).selectOption('van-gogh-wheat-field');await selects.nth(1).selectOption('van-gogh-wheat-field');
  await page.getByText('You selected the same article twice. Choose a different article to compare.').waitFor({timeout:3000});
  await selects.nth(1).selectOption('reporting-an-exhibition');
  assert.equal(await page.getByText('You selected the same article twice. Choose a different article to compare.').count(),0);
  const guide=page.locator('.comparison-grid section').nth(1).getByRole('link',{name:'This edition’s exhibition guide'});
  assert.equal(new URL(await guide.getAttribute('href'),page.url()).pathname,new URL(url('en/on-view/')).pathname);
 });
 if(staticReader)await check('chat source links stay inside the deployment path',async()=>{
  await page.goto(url('en/chat/'));await page.getByRole('textbox',{name:'Your question'}).fill('announcement');await page.getByRole('button',{name:'Ask the art desk',exact:true}).click();
  const guide=page.locator('.answer').getByRole('link',{name:'This edition’s exhibition guide'});
  await guide.waitFor({timeout:3000});assert.equal(new URL(await guide.getAttribute('href'),page.url()).pathname,new URL(url('en/on-view/')).pathname);
 });
 if(failures.length)throw Error(failures.join('\n'));
}
