import {createHash} from 'node:crypto';
import {mkdir,writeFile,rename} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
export const collectionSource={id:'met-open-access',publisher:'The Metropolitan Museum of Art',kind:'collection metadata',enabled:true,permission:'approved',permissionUrl:'https://www.metmuseum.org/hubs/open-access',scope:'CC0 basic collection metadata; designated public-domain images are handled separately',objects:[436535,45434,436121,437853,436105]};
export function collectionRecord(x,now=new Date().toISOString()){
 if(x?.isPublicDomain!==true||!Number.isInteger(x.objectID)||!collectionSource.objects.includes(x.objectID)||typeof x.title!=='string'||!x.title.trim()||!x.artistDisplayName||!/^https:\/\/www\.metmuseum\.org\/art\/collection\/search\/\d+$/.test(x.objectURL))throw Error('Invalid or uncleared collection record');
 const value={id:`met-${x.objectID}`,title:x.title.slice(0,700),artist:x.artistDisplayName.slice(0,300),objectDate:String(x.objectDate||'').slice(0,100),url:x.objectURL,publisher:collectionSource.publisher,kind:collectionSource.kind,rights:'CC0',permissionEvidence:collectionSource.permissionUrl,collectedAt:now,publicationDate:null,bodyRetrieved:false};
 return {...value,metadataHash:createHash('sha256').update(JSON.stringify([value.id,value.title,value.artist,value.objectDate,value.url])).digest('hex')};
}
export async function collect(fetcher=fetch,now=new Date().toISOString()){
 const items=[],failures=[];
 for(const id of collectionSource.objects){try{const r=await fetcher(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`,{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error(`HTTP ${r.status}`);const record=collectionRecord(await r.json(),now);if(!items.some(x=>x.id===record.id))items.push(record)}catch{failures.push({objectId:id,status:'unavailable'})}}
 if(!items.length)throw Error('Collection failed; previous edition must remain unchanged');
 return {version:1,collectedAt:now,status:failures.length?'partial':'complete',scope:collectionSource.scope,kind:'collection metadata',items,failures,newsStatus:'Specialist news feeds are permission-pending. These are collection records, not newly published art news.'};
}
export async function saveCollection(root,result){const folder=join(root,'news');await mkdir(folder,{recursive:true});const text=JSON.stringify(result,null,2)+'\n';const day=result.collectedAt.slice(0,10);for(const name of [`${day}.json`,'latest.json']){const file=join(folder,name);await writeFile(file+'.tmp',text);await rename(file+'.tmp',file)}}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const result=await collect();await saveCollection(resolve(process.argv[2]||'public'),result);console.log(`${result.items.length} attributed collection records; ${result.failures.length} unavailable. No article bodies or news summaries collected.`)}
