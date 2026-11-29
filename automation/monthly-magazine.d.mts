export interface MagazineIssue {id:string;date:string;status:string;reviewedContentHash?:string;reviews:{editorial:boolean;english:boolean;hindi:boolean};title:{en:string;hi:string};description:{en:string;hi:string};cover:string;art:{en:string;hi:string};chapters:{id:string;title:{en:string;hi:string};standfirst:{en:string;hi:string};paragraphs:{en:string[];hi:string[]};links:{path:string;label:{en:string;hi:string}}[]}[]}
export const magazineIssues:MagazineIssue[];
export function magazineIssue(id:string):MagazineIssue|undefined;
export function deliverableIssue(issue?:MagazineIssue):boolean;
export function magazineReviewPayload(issue:MagazineIssue):string;
export function magazineWordCount(issue:MagazineIssue,lang?:'en'|'hi'):number;
