[i]=(f=require('fs')).readdirSync('/input')
f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync('/input/'+i)+'').replace(/^.*\n|(.)\1*/g,m=>m<'A'?'':m.length+m[0]))