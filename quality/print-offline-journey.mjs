import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
export async function checkPrintAndOffline(browser,url,{staticReader=false,artifacts=false}={}){
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:794,height:1123}}),page=await context.newPage();
 try{
  await page.goto(url('en/my-reading/'));await page.getByText('Saved reading needs JavaScript. Turn it on to open your list, or browse the journal.',{exact:true}).waitFor();assert.equal(await page.getByText('Loading your reading list…',{exact:true}).isVisible(),false);await page.getByRole('link',{name:'Browse the journal',exact:true}).click();await page.getByText('Search needs JavaScript. All articles in this edition are listed below.',{exact:true}).waitFor();assert.equal(await page.locator('.list-story').count(),16);assert.equal(await page.getByRole('searchbox').count(),0);assert.equal(await page.getByRole('button',{name:'Save for later',exact:true}).count(),0);
  await page.goto(url('en/chat/'));await page.getByText('The research desk needs JavaScript. You can still read the articles and follow their sources.',{exact:true}).waitFor();assert.equal(await page.locator('form').isVisible(),false);
  await page.goto(url('en/on-view/'));assert.equal(await page.locator('[data-guide-list] article').count(),5);assert.equal(await page.getByRole('combobox').count(),0);
  await page.goto(url('en/stories/anna-atkins-blueprints/'));await page.locator('.article-body').waitFor();assert.equal(await page.locator('.article-body>h2').count(),4);assert.ok(await page.locator('.article>.artwork-figure img').isVisible());assert.equal(await page.locator('.article>.artwork-figure .artwork-link').getAttribute('href'),new URL(url('artworks/285421.jpg')).pathname);
  assert.ok(await page.locator('#sources li').count()>=3);assert.equal(await page.getByRole('button',{name:'Save for later',exact:true}).count(),0);
  if(artifacts){await mkdir('.data/qa',{recursive:true});await page.setViewportSize({width:390,height:844});await page.screenshot({path:'.data/qa/article-no-javascript-mobile.png',fullPage:true});await page.setViewportSize({width:794,height:1123})}
  console.log('Passed: no-JavaScript reading preserves articles, artwork, chapters and sources; unavailable tools have clear fallback states');
  await page.emulateMedia({media:'print'});
  for(const slug of ['anna-atkins-blueprints','shiva-movement-in-metal']){
   await page.goto(url(`en/stories/${slug}/`));await page.locator('.article>.artwork-figure img').evaluate(img=>img.decode());await page.evaluate(()=>document.fonts.ready);
   const styles=await page.locator('.article').evaluate(el=>({display:getComputedStyle(el).display,position:getComputedStyle(el.querySelector(':scope>.artwork-figure')).position}));assert.equal(styles.display,'block');assert.equal(styles.position,'static');const masthead=await page.locator('.masthead-row').boundingBox(),heading=await page.locator('h1').boundingBox();assert.ok(masthead.y+masthead.height<=heading.y,'printed masthead must precede and not overlap the headline');assert.equal(await page.locator('.utility').isVisible(),false);assert.equal(await page.locator('.article-related').isVisible(),false);assert.equal(await page.locator('.publication-footer').isVisible(),false);assert.equal(await page.locator('.reader-noscript').isVisible(),false);assert.ok(await page.locator('.draft-line').isVisible());assert.ok(await page.locator('.article>.artwork-figure figcaption').isVisible());assert.ok(await page.locator('.artwork-facts').isVisible());assert.ok(await page.locator('#sources li').first().isVisible());assert.ok(await page.locator('#sources li>a').first().evaluate(el=>getComputedStyle(el,'::after').content.includes(el.href)));
   const bounds=await page.locator('.article>.artwork-figure img').boundingBox();assert.ok(bounds.height<=341);assert.ok(bounds.width<=794);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   if(artifacts)await page.pdf({path:`.data/qa/print-${slug}.pdf`,format:'A4',preferCSSPageSize:true,printBackground:true});
  }
  console.log('Passed: print uses a linear article, complete credited artwork, retained draft status, source URLs and no screen navigation');
 }finally{await context.close()}
}
