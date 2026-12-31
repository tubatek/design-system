export const limits={
  js:49000,jsGzip:14500,jsBr:13000,css:20000,cssGzip:4800,cssBr:4200,
  tgz:31000,cold:200,mount:100,filter:25
}
export const coverageFloor=30
export function gate(sample,reviewed){
  for(const row of [sample,reviewed]){
    for(const [key,max] of Object.entries(limits)){
      if(!Number.isFinite(row[key])||row[key]<=0||row[key]>max)
        throw Error(key+' measured '+row[key]+', expected (0, '+max+']')
    }
    if(!Number.isFinite(row.coverage)||row.coverage<coverageFloor||row.coverage>100)
      throw Error('DataGrid coverage outside '+coverageFloor+'–100%')
  }
  for(const key of ['version','digest','js','jsGzip','jsBr','css','cssGzip','cssBr','tar','tgz','tarBr']){
    if(!sample[key]||sample[key]!==reviewed[key])throw Error('Unreviewed '+key)
  }
}
