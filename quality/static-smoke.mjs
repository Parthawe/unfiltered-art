import{checkArtLetter}from'./newsletter-journey.mjs';
import{checkPrintAndOffline}from'./print-offline-journey.mjs';
import{checkCorrectionDraft}from'./correction-draft-journey.mjs';
import{checkReaderResilience}from'./reader-resilience-journey.mjs';
import{checkSectionBrowsing}from'./section-browsing-journey.mjs';
import{checkCloseReading}from'./close-reading-journey.mjs';
import{checkReaderRecovery}from'./reader-recovery-journey.mjs';
import{checkArtworkViewer}from'./artwork-viewer-journey.mjs';
import assert from'node:assert/strict';import{chromium}from'playwright';
const base=process.env.QA_BASE_URL;if(!base)throw Error('QA_BASE_URL required');const browser=await chromium.launch(),page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));const url=p=>new URL(p,base).href;
try{
 await page.goto(url('en/'));await page.locator('h1').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.equal(await page.locator('script[src*="_next"]').count(),0);
 await page.goto(url('en/on-view/'));await page.getByLabel('Exhibition city',{exact:true}).selectOption('Brussels');await page.waitForFunction(()=>document.querySelectorAll('[data-guide-list] article').length===1);await page.getByLabel('Exhibition medium',{exact:true}).selectOption('Textiles');await page.getByText('No exhibitions match both filters.').waitFor();await page.getByRole('button',{name:'Reset exhibition filters'}).click();assert.equal(await page.locator('[data-guide-list] article').count(),5);
 await page.goto(url('en/latest/'));await page.getByRole('searchbox').fill('Hokusai');await page.waitForFunction(()=>document.querySelectorAll('.list-story').length===1);await page.getByRole('button',{name:'Save for later'}).click();await page.getByRole('button',{name:'Saved',exact:true}).waitFor();await page.goto(url('en/my-reading/'));await page.locator('.list-story').waitFor();assert.match(await page.locator('.list-story').innerText(),/Hokusai/);
 await page.goto(url('en/chat/'));await page.getByRole('textbox',{name:'Your question'}).fill('Hokusai');await page.getByRole('button',{name:'Ask the art desk'}).click();await page.locator('.answer').waitFor();assert.match(await page.locator('.answer').innerText(),/Hokusai/);assert.match(await page.locator('.answer').innerText(),/No model was called/);
 await page.goto(url('en/compare/'));await page.locator('.comparison-grid select').nth(1).selectOption('open-access-is-specific');assert.match(await page.locator('.comparison-grid section').nth(1).innerText(),/Open access starts/);
 for(const path of['en/analyse/','en/article-review/','en/editor/']){await page.goto(url(path));assert.match(await page.locator('main').innerText(),/no connected private analysis/);for(const b of await page.locator('.desk-form button').all())assert.equal(await b.isDisabled(),true)}
 await page.goto(url('en/latest/'));await page.getByRole('searchbox').fill('zzzzzz');await page.getByText('No matching stories').waitFor();assert.equal(await page.locator('.collection-updates').count(),0);await page.getByRole('link',{name:'Browse the collection register',exact:true}).click();await page.locator('.collection-updates ul').waitFor();assert.equal(await page.locator('.collection-updates li').count(),5);
 await page.goto(url('en/privacy/'));assert.match(await page.locator('[data-service-copy=research-questions]').innerText(),/in your browser/);assert.doesNotMatch(await page.locator('[data-service-copy=research-questions]').innerText(),/Questions are sent/);
 await page.goto(url('en/stories/hokusai-beyond-the-thumbnail/'));assert.equal(await page.locator('.article-body>h2').count(),4);await page.goto(url('en/sections/prints/'));assert.match(await page.locator('main').innerText(),/Hokusai/);
 await checkArtworkViewer(page,url);await checkReaderRecovery(page,url,{staticReader:true});await checkCloseReading(page,url);await checkSectionBrowsing(page,url);
 await checkReaderResilience(browser,url,{staticReader:true,screenshots:process.env.QA_CAPTURE==='true'});
 await checkCorrectionDraft(browser,url,{screenshots:process.env.QA_CAPTURE==='true'});
 await checkPrintAndOffline(browser,url,{staticReader:true});
 await checkArtLetter(page,url,{staticReader:true});
 assert.deepEqual(errors,[]);console.log('Static reader smoke passed: mobile layout, search, saved reading, corpus chat, comparison, collection updates and disabled private-service forms.');
}finally{await browser.close()}
