export function collectionHealth(value,now=new Date()){
 const age=now.getTime()-Date.parse(value?.collectedAt);if(!Number.isFinite(age)||age< -300000)return{status:'fail',reason:'invalid_collection_timestamp'};
 if(age>36*3600000)return{status:'fail',reason:'collection_older_than_36_hours'};
 if(value?.version!==1||value.kind!=='collection metadata'||!Array.isArray(value.items)||!value.items.length||!Array.isArray(value.failures))return{status:'fail',reason:'invalid_or_empty_collection'};
 if(value.items.some(x=>x.rights!=='CC0'||x.bodyRetrieved!==false||x.publicationDate!==null))return{status:'fail',reason:'scope_violation'};
 return{status:value.failures.length?'warn':'pass',reason:value.failures.length?'partial_collection':'fresh_metadata',records:value.items.length,scope:'One institutional collection, not independent news coverage'};
}
export async function checkReader(fetcher=fetch,now=new Date()){
 const root='https://parthawe.github.io/unfiltered-art',checks=[];
 for(const path of ['/en/','/en/latest/','/en/chat/']){try{const r=await fetcher(root+path,{signal:AbortSignal.timeout(12000)});await r.body?.cancel();checks.push({check:path,status:r.ok?'pass':'fail'})}catch{checks.push({check:path,status:'fail'})}}
 try{const r=await fetcher(root+'/news/latest.json',{signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error();checks.push({check:'collection',...collectionHealth(await r.json(),now)})}catch{checks.push({check:'collection',status:'fail',reason:'metadata_unavailable'})}
 return{checkedAt:now.toISOString(),status:checks.some(x=>x.status==='fail')?'fail':checks.some(x=>x.status==='warn')?'warn':'pass',checks,modelCalls:0,privateBackend:'not_provisioned'};
}
