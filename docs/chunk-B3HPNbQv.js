import{an as h}from"./main.js";var l=500;var R=(a,s,c,t)=>{if(!a.persisted||!s)return;let f=Date.now(),r=()=>{let o=c();if(s.value!==o){s.type===`password`?t(s.value):s.value=o;return}Date.now()-f<l&&h(r)};h(r)};export{R as t};
//# debugId=fe3ae2db-8122-5367-abae-4cbcf3b35751
//# sourceMappingURL=chunk-B3HPNbQv.js.map