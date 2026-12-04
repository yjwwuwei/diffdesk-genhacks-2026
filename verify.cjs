const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const context=vm.createContext({});vm.runInContext(fs.readFileSync('index.html','utf8').split('<script id="engine">')[1].split('</script>')[0],context);
const diff=context.diff;
const inputs=[
 ()=>{const x=diff('id,v\n01,2\n02,3\n03,4','v,id\n5,01\n4,03\n6,04','id');assert.equal([x.added,x.removed,x.changed,x.same].join(), '1,1,1,1');},
 ()=>assert.equal(diff('id,v\na,"x,y"','id,v\na,"x,y"','id').same,1),
 ()=>assert.equal(diff('id,v\r\na,"x\r\ny"\r\n','id,v\r\na,"x\r\ny"\r\n','id').same,1),
 ()=>assert.equal(diff('id,v\na,"a""b"','id,v\na,"a""b"','id').same,1),
 ()=>assert.throws(()=>diff('id,v\na,x\na,y','id,v\na,z','id'),/Duplicate key/),
 ()=>assert.throws(()=>diff('id,v\na,x','id,v\n ,y','id'),/Empty key/),
 ()=>assert.equal(diff('id,v\na,','id,v\na,0','id').changed,1),
 ()=>assert.equal(diff('id,v\na,0','id,w\na,0','id').columnsRemoved[0],'v'),
 ()=>assert.throws(()=>diff('id,v\na,x','id,v\na,"y','id'),/Unclosed quote/),
 ()=>assert.throws(()=>diff('id,v\na,x','id,v\na,"y"text','id'),/Unexpected text/),
 ()=>assert.throws(()=>diff('id,v,v\na,x,z','id,v\na,y','id'),/unique/),
 ()=>assert.throws(()=>diff('id,v\na','id,v\na,y','id'),/field count/),
 ()=>assert.equal(diff('\uFEFFid,v\na,x\n','id,v\na,x','id').same,1),
 ()=>assert.equal(diff('id,v','id,v\na,x','id').added,1),
 ()=>assert.equal(diff('id,v\n001,x','id,v\n1,x','id').removed,1),
 ()=>assert.throws(()=>diff('id,v','slug,v','id'),/Missing key/),
 ()=>assert.throws(()=>diff('id,v\n'+'x'.repeat(1e6),'id,v','id'),/exceeds/)
];
inputs.forEach(fn=>fn()); console.log(inputs.length+' engine assertions passed.');
