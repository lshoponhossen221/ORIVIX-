function sh_(){
  var ss=SpreadsheetApp.getActiveSpreadsheet(),s=ss.getSheetByName('Receipts');
  if(!s){s=ss.insertSheet('Receipts');
    s.getRange('A:G').setNumberFormat('@');
    s.appendRow(['id','time','name','mobile','address','amount','note']);}
  return s;
}
function doPost(e){
  var d=JSON.parse(e.postData.contents);
  sh_().appendRow([d.id,d.time,d.name,d.mobile,d.address,d.amount,d.note]);
  return ContentService.createTextOutput('ok');
}
function doGet(){
  var v=sh_().getDataRange().getValues();v.shift();
  var a=v.map(function(r){return{id:String(r[0]),time:String(r[1]),name:String(r[2]),mobile:String(r[3]),address:String(r[4]),amount:String(r[5]),note:String(r[6])}});
  return ContentService.createTextOutput(JSON.stringify(a)).setMimeType(ContentService.MimeType.JSON);
}
