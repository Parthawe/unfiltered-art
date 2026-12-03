/* Shared progressive artwork viewer for application and static reader. */
(()=>{'use strict';
 if(!window.HTMLDialogElement||document.documentElement.dataset.artworkViewer)return;
 document.documentElement.dataset.artworkViewer='ready';
 let dialog,stage,image,caption,zoom,status,opener,previousOverflow;
 const make=(tag,text)=>{const node=document.createElement(tag);if(text)node.textContent=text;return node};
 function setZoom(on){stage.classList.toggle('is-zoomed',on);zoom.textContent=on?'Fit to screen':'Zoom in';zoom.setAttribute('aria-pressed',String(on));stage.scrollTo(0,0)}
 function create(){
  dialog=make('dialog');dialog.className='artwork-viewer';dialog.setAttribute('aria-labelledby','artwork-viewer-title');
  const toolbar=make('header'),title=make('h2','A closer look');title.id='artwork-viewer-title';
  const controls=make('div');controls.className='artwork-viewer-controls';zoom=make('button','Zoom in');zoom.type='button';zoom.setAttribute('aria-pressed','false');zoom.onclick=()=>setZoom(!stage.classList.contains('is-zoomed'));
  const close=make('button','Close');close.type='button';close.autofocus=true;close.onclick=()=>dialog.close();controls.append(zoom,close);toolbar.append(title,controls);
  stage=make('div');stage.className='artwork-viewer-stage';stage.tabIndex=0;stage.setAttribute('role','region');stage.setAttribute('aria-label','Artwork. When zoomed, use arrow keys or scroll to explore.');
  image=make('img');image.decoding='async';image.onload=()=>{status.hidden=true;zoom.disabled=false};image.onerror=()=>{status.textContent='The image could not load. Open the image file below or close and try again.';status.hidden=false;zoom.disabled=true};stage.append(image);
  const details=make('footer');caption=make('div');caption.className='artwork-viewer-caption';status=make('p','Loading image…');status.className='artwork-viewer-status';status.setAttribute('role','status');details.append(status,caption);dialog.append(toolbar,stage,details);document.body.append(dialog);
  dialog.addEventListener('close',()=>{document.documentElement.style.overflow=previousOverflow;if(opener?.isConnected)opener.focus({preventScroll:true});image.removeAttribute('src');});
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
 }
 document.addEventListener('click',event=>{
  const link=event.target instanceof Element?event.target.closest('a.artwork-link,a[data-artwork-open]'):null;
  if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const figure=link.closest('figure')||Array.from(document.querySelectorAll('figure[data-artwork-id]')).find(node=>node.dataset.artworkId===link.dataset.artworkRef);const original=figure?.querySelector('img');if(!original)return;
  event.preventDefault();if(!dialog)create();opener=link;
  caption.replaceChildren();const credit=figure.querySelector('figcaption');if(credit){const copy=credit.cloneNode(true);copy.querySelectorAll('.caption-inspect').forEach(node=>node.remove());caption.append(copy);}
  const full=make('a','Open image file');full.href=link.href;full.target='_blank';full.rel='noopener';caption.append(full);
  setZoom(false);zoom.disabled=true;status.textContent='Loading image…';status.hidden=false;image.alt=original.alt;image.src=link.href;
  previousOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';dialog.showModal();
 });
})();
