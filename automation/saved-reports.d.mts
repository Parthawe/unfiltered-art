export interface SavedReport {id:string;title:string;url:string;publisher:string;publisherGroup:string;language:string;publishedAt:string;kind:'reporting'|'official';savedAt:string}
export const SAVED_REPORTS_KEY:string;export const SAVED_REPORTS_LIMIT:number;
export function cleanSavedReport(input:any,now?:number):SavedReport|null;
export function cleanSavedReports(input:unknown,now?:number):SavedReport[];
export function isSavedReport(reports:SavedReport[],item:{id:string;url:string}):boolean;
export function toggleSavedReport(reports:SavedReport[],input:unknown,now?:number):{reports:SavedReport[];reason:string|null};
export function saveReportButton(item:unknown,lang?:string):string;
