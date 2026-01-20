let entries=[];
function uploadImages(){alert("Images uploaded. Backend OCR will process them.");}
function exportCSV(){
 let csv="Number,Amount\n";let t=0;
 entries.forEach(e=>{csv+=`${e.number},${e.amount}\n`;t+=e.amount});
 csv+=`\nTO,${t}`;
 let b=new Blob([csv],{type:"text/csv"});
 let a=document.createElement("a");
 a.href=URL.createObjectURL(b);a.download="teer_result.csv";a.click();
}
