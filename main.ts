a=require('fs'),d=a.readdirSync('/input')[0],a.writeFileSync('/output/'+d.slice(0,-3)+'.out',(a.readFileSync('/input/'+d)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
