const t = [1, -1, 3, 4]
const t2 = t.concat(5)

console.log("t=",t);
console.log("t2=",t2);
console.log(t.length);

t.forEach(x => { 
    console.log(x);
    })

const t3 = t2.map( x => x*2)
console.log("t3=",t3);
const t4 = t3.map( x => '<li>' + x + '<li/>')
console.log(t4);

const [primer, seg,...demas] = t
console.log('primer',primer);
console.log('seg', seg);
consoleS.log('demas', demas);