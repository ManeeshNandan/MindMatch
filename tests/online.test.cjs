const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../online.js'),'utf8');
// Instrument only in the test VM; production code exports no board state.
const end=source.lastIndexOf('})();');
const body=source.slice(0,end)+`
globalThis.test={setup(h,board,config,transport){host=h;own=board.slice();rules=config;conn=transport;stage='setup';locked=true;remoteReady=false;myTurn=false;seq=0;round=1;finished=false;score=[0,0];notice='';networkPaused=false;rematchMine=false;rematchOther=false;},receive,submitGuess,requestRematch,fail,pauseNetwork,resumeNetwork,errorText(){return document.getElementById('networkError')?.textContent},lock(board){own=board.slice();locked=true;begin()},state(){return {stage,own:own.slice(),seq,round,myTurn,finished,score:score.slice(),networkPaused}}};
`+source.slice(end);
function player(){const errorNode={textContent:''};const root={classList:{toggle(){},remove(){}},querySelectorAll(){return []},innerHTML:''};const context={document:{getElementById(id){return id==='app'?root:id==='home'?{onclick(){}}:id==='networkError'&&root.innerHTML.includes('id="networkError"')?errorNode:null}},window:{},location:{search:''},URLSearchParams,phase:'home',render(){},selected:null,slots(){return ''},colors(){return ''},btn(){return ''},bind(){},eliminate(a,c){const i=a.lastIndexOf(c);return i<0?a.slice():a.slice(0,i)},matchMedia(){return {matches:true}},setTimeout(){return 1},clearTimeout(){}};vm.createContext(context);vm.runInContext(body,context);return context.test}
const a=player(),b=player(),queue=[],wire=[];const transport=(target)=>({open:true,send(m){const copy=JSON.parse(JSON.stringify(m));wire.push(copy);queue.push(()=>target.receive(copy))},close(){this.open=false}});
const drain=()=>{while(queue.length)queue.shift()()};const rules={count:5,colors:4,best:3};
a.setup(true,[0,0,0,0,0],rules,transport(b));b.setup(false,[1,2,1,3,3],rules,transport(a));a.receive({type:'ready',round:1});b.receive({type:'ready',round:1});assert(a.state().myTurn);assert(!b.state().myTurn);
a.submitGuess(1);drain();assert.equal(b.state().own.join(','),'1,2');assert.equal(a.state().seq,1);assert(b.state().myTurn);assert(!a.state().myTurn);
b.submitGuess(3);drain();assert.equal(a.state().own.length,5);assert(a.state().myTurn);a.pauseNetwork();a.submitGuess(1);assert(a.state().networkPaused);assert.equal(queue.length,0);a.resumeNetwork();
a.submitGuess(1);drain();assert.equal(a.state().stage,'victory');assert.equal(b.state().stage,'loss');assert.equal(a.state().score[0],1);
assert(wire.every(m=>!('own'in m)&&!('board'in m)&&!('remaining'in m)&&!('removed'in m)));
a.requestRematch();drain();b.requestRematch();drain();assert.equal(a.state().round,2);assert.equal(b.state().round,2);a.lock([0,0,0,0,0]);b.lock([1,1,1,1,1]);a.receive({type:'ready',round:2});b.receive({type:'ready',round:2});assert(b.state().myTurn);assert(!a.state().myTurn);
a.receive({type:'ack',round:1,seq:1});assert.equal(a.state().stage,'play');
b.submitGuess(0);drain();assert.equal(a.state().own.length,4);assert(a.state().myTurn);
// Invalid local moves cannot generate messages.
const before=wire.length;a.submitGuess(-1);a.submitGuess(4);a.submitGuess(1.5);assert.equal(wire.length,before);assert(a.state().myTurn);
// Malformed remote messages close the session without changing the board.
const original=a.state().own.join(',');a.receive([]);assert.equal(a.state().stage,'error');assert.equal(a.state().own.join(','),original);assert.match(a.errorText(),/Invalid game message/);
// A completed result is retained after connection loss.
const c=player(),d=player();c.setup(true,[0],rules,transport(d));d.setup(false,[1],rules,transport(c));c.receive({type:'ready',round:1});d.receive({type:'ready',round:1});c.submitGuess(1);drain();assert.equal(c.state().seq,d.state().seq);c.fail('Disconnected');assert.equal(c.state().stage,'victory');assert.equal(c.state().score[0],1);
console.log('Two-peer simulated protocol tests passed');