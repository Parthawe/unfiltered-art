import assert from 'node:assert/strict';
export async function checkCloseReading(page,url){
 await page.setViewportSize({width:390,height:844});
 await page.goto(url('en/stories/anna-atkins-blueprints/'));
 await page.waitForFunction(()=>document.documentElement.dataset.artworkViewer==='ready');
 const inspect=page.locator('.article-inspect [data-artwork-open]');await inspect.scrollIntoViewIfNeeded();
 const top=await page.evaluate(()=>scrollY);await inspect.click();const viewer=page.getByRole('dialog',{name:'A closer look'});await viewer.waitFor();
 await page.waitForFunction(()=>document.querySelector('.artwork-viewer img').naturalWidth>0);
 assert.match(await viewer.innerText(),/Anna Atkins/);assert.equal(await viewer.locator('[data-artwork-open]').count(),0,'viewer credit must not include recursive inspection triggers');
 await page.keyboard.press('Escape');assert.equal(await inspect.evaluate(node=>node===document.activeElement),true);assert.ok(Math.abs(await page.evaluate(()=>scrollY)-top)<4);
 await page.locator('#passage-4 .citation').click();await page.locator('#source-2 .source-backlinks a[href="#passage-4"]').click();assert.equal(new URL(page.url()).hash,'#passage-4');
 await page.locator('.article-meta .save-feedback').getByText('Saves in this browser only.',{exact:true}).waitFor();await page.locator('.article-meta').getByRole('button',{name:'Save for later',exact:true}).click();await page.locator('.article-meta .save-feedback').getByText('Saved in this browser only.',{exact:true}).waitFor();
 await page.goto(url('en/my-reading/'));await page.getByText('Saved in this browser only. Your list is not synced to other browsers or devices.',{exact:true}).waitFor();
 await page.goto(url('en/latest/'));await page.getByRole('searchbox').fill('zzzznomatch');await page.getByRole('heading',{name:'No matching stories',exact:true}).waitFor();assert.equal(await page.locator('.collection-updates').count(),0);
 const reset=page.getByRole('button',{name:'Clear filters',exact:true});await reset.scrollIntoViewIfNeeded();assert.equal(await reset.isVisible(),true);await reset.click();assert.equal(await page.locator('.list-story').count(),16);
 await page.getByRole('link',{name:'Browse the collection register',exact:true}).click();await page.locator('.collection-updates li').first().waitFor();assert.equal(await page.locator('.collection-updates li').count(),5);
 await page.goto(url('en/on-view/'));await page.getByLabel('Exhibition city',{exact:true}).selectOption('Brussels');await page.getByText('Showing 1 of 5 exhibitions.',{exact:true}).waitFor();
 await page.goto(url('en/stories/van-gogh-wheat-field/'));assert.equal(await page.locator('.source-backlinks').count(),1);assert.ok(await page.locator('.source-backlinks a').count()>0);
 await page.goto(url('en/'));assert.ok(await page.locator('.lead-sidebar .teaser figcaption').evaluate(node=>parseFloat(getComputedStyle(node).fontSize)>=12));
 console.log('Close-reading journeys passed: contextual artwork inspection, return links, browser-only saving, search/collection separation, visible guide counts and phone caption sizing.');
}
