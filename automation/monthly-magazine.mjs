import{createHash}from'node:crypto';
export const magazineIssues=[];
export const magazineIssue=id=>magazineIssues.find(x=>x.id===id);
export const magazineReviewPayload=issue=>JSON.stringify({id:issue.id,title:issue.title,description:issue.description,chapters:issue.chapters,art:issue.art,cover:issue.cover});
export const deliverableIssue=issue=>!!issue&&issue.status==='published'&&issue.reviews.editorial&&issue.reviews.english&&issue.reviews.hindi&&issue.reviewedContentHash===createHash('sha256').update(magazineReviewPayload(issue)).digest('hex');
export const magazineWordCount=(issue,lang='en')=>issue.chapters.flatMap(x=>x.paragraphs[lang]).join(' ').split(/\s+/).length;
