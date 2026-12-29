export type Audit={score:number;grade:string;words:number;sentences:number;avgSentence:number;longWords:number;issues:string[];wins:string[]}
export function auditText(text:string):Audit{
 const clean=text.trim(); const words=clean?clean.split(/\s+/):[];
 const sentences=clean?clean.split(/[.!?]+/).filter(s=>s.trim()):[];
 const avg=sentences.length?words.length/sentences.length:0;
 const long=words.filter(w=>w.replace(/[^a-z]/gi,'').length>10).length;
 const caps=words.filter(w=>w.length>3&&w===w.toUpperCase()).length;
 let score=100; const issues:string[]=[]; const wins:string[]=[];
 if(avg>20){score-=25;issues.push(`Sentences average ${avg.toFixed(0)} words — aim under 20.`)}else if(avg>0)wins.push('Sentence length is comfortable.');
 if(long>words.length*0.08){score-=20;issues.push(`${long} very long words may block readers.`)}else wins.push('Word choice is mostly plain.');
 if(caps>2){score-=15;issues.push('ALL-CAPS words are hard to read and sound like shouting.')}
 if(words.length>300&&!clean.includes('\n')){score-=15;issues.push('One giant block of text — add headings and breaks.')}
 if(!clean) {score=0;issues.push('Paste some text to begin.')}
 score=Math.max(0,Math.min(100,score));
 return {score,grade:score>=85?'Excellent':score>=65?'Good':score>=45?'Needs work':'Hard to read',words:words.length,sentences:sentences.length,avgSentence:avg,longWords:long,issues,wins};
}
export function simplify(text:string):string{
 const swaps:Record<string,string>={utilize:'use',approximately:'about',demonstrate:'show',purchase:'buy',require:'need',assistance:'help',individuals:'people',therefore:'so',however:'but',additionally:'also',commence:'start',terminate:'end',sufficient:'enough',numerous:'many',obtain:'get',provide:'give',regarding:'about',prior:'before',subsequent:'next',attempt:'try',inform:'tell',request:'ask',receive:'get',ensure:'make sure',currently:'now',previously:'before',immediately:'right away',frequently:'often',particularly:'especially',significant:'big',essential:'needed',appropriate:'right',additional:'more',complete:'finish',include:'add',inquire:'ask',notify:'tell',permit:'allow',possess:'have',proceed:'go on',remain:'stay',respond:'reply',select:'choose',submit:'send',verify:'check'};
 return text.replace(/\b[A-Za-z]+\b/g,w=>{const s=swaps[w.toLowerCase()];if(!s)return w;return w[0]===w[0].toUpperCase()?s[0].toUpperCase()+s.slice(1):s});
}
export const samples=[
 {title:'City bus notice',tag:'Transport',text:'Passengers are hereby informed that due to road maintenance, Route 12 will utilize an alternative corridor approximately between 9 AM and 5 PM. Individuals who require assistance should request help from staff prior to boarding. We apologize for any inconvenience and will provide additional information subsequently.'},
 {title:'Clinic appointment letter',tag:'Health',text:'Your appointment is confirmed. Please arrive fifteen minutes prior to your scheduled time and bring your insurance card and a list of current medications. If you need to reschedule, contact us immediately. Interpreters are available upon request at no additional cost.'},
 {title:'School admission form',tag:'Education',text:'Parents must submit the completed application form, birth certificate, and proof of address before the deadline. Incomplete applications will not be processed. If you require assistance completing this form, our office provides help in twelve languages.'},
 {title:'Bank fee update',tag:'Money',text:'From next month, the monthly account fee will increase. Customers who maintain a minimum balance will not be charged. You may close your account at any time without penalty. Please contact us if you have questions regarding this change.'},
];
export const library=Array.from({length:60},(_,i)=>({id:i+1,title:['Bus notice','Clinic letter','School form','Bank update','Library hours','Job posting','Housing notice','Exam guide'][i%8]+' '+(Math.floor(i/8)+1),tag:['Transport','Health','Education','Money','Community','Work','Housing','Learning'][i%8],score:38+((i*13)%58),lang:['English','Hindi','Spanish','French','Arabic','Portuguese'][i%6]}));
