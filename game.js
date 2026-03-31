// ============================================
// ZONE X - 5 GAME VERSION WITH SOUNDS
// ============================================
var playerLives = 3;
var arenasCleared = 0;
var gameRunning = false;
var animFrame = null;
var patternKeyHandler = null;
var TOTAL_ARENAS = 5;

var keys = {};
document.addEventListener('keydown', function(e) {
    keys[e.key] = true; keys[e.code] = true;
    if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].indexOf(e.key) !== -1) e.preventDefault();
});
document.addEventListener('keyup', function(e) { keys[e.key] = false; keys[e.code] = false; });
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { var m = document.getElementById('mainMenu'); if (m.classList.contains('active')) showCardSelect(); }
});

// SOUNDS
var AudioCtx = window.AudioContext || window.webkitAudioContext;
var audioCtx = null;
function initAudio() { if (!audioCtx) { try { audioCtx = new AudioCtx(); } catch(e) {} } }

function playClick() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(800,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(1200,audioCtx.currentTime+0.1);g.gain.setValueAtTime(0.15,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.15);o.start();o.stop(audioCtx.currentTime+0.15);} catch(e){} }
function playDeath() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sawtooth';o.frequency.setValueAtTime(200,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(30,audioCtx.currentTime+0.8);g.gain.setValueAtTime(0.3,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.8);o.start();o.stop(audioCtx.currentTime+0.8);} catch(e){} }
function playVictory() { try { initAudio(); if(!audioCtx)return; var notes=[523,659,784,1047]; for(var i=0;i<notes.length;i++){var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(notes[i],audioCtx.currentTime+i*0.15);g.gain.setValueAtTime(0,audioCtx.currentTime+i*0.15);g.gain.linearRampToValueAtTime(0.15,audioCtx.currentTime+i*0.15+0.05);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+i*0.15+0.4);o.start(audioCtx.currentTime+i*0.15);o.stop(audioCtx.currentTime+i*0.15+0.4);} } catch(e){} }
function playStep() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='triangle';o.frequency.setValueAtTime(150+Math.random()*50,audioCtx.currentTime);g.gain.setValueAtTime(0.04,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.08);o.start();o.stop(audioCtx.currentTime+0.08);} catch(e){} }
function playPatternNote(i) { try { initAudio(); if(!audioCtx)return; var f=[261,329,392,523]; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(f[i],audioCtx.currentTime);g.gain.setValueAtTime(0.2,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.4);o.start();o.stop(audioCtx.currentTime+0.4);} catch(e){} }
function playCorrect() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(523,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(784,audioCtx.currentTime+0.15);g.gain.setValueAtTime(0.15,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.3);o.start();o.stop(audioCtx.currentTime+0.3);} catch(e){} }
function playWrong() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='square';o.frequency.setValueAtTime(200,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(80,audioCtx.currentTime+0.3);g.gain.setValueAtTime(0.2,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.4);o.start();o.stop(audioCtx.currentTime+0.4);} catch(e){} }
function playFlip() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(300,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(900,audioCtx.currentTime+0.12);g.gain.setValueAtTime(0.12,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.2);o.start();o.stop(audioCtx.currentTime+0.2);} catch(e){} }
function playPass() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(1200,audioCtx.currentTime);g.gain.setValueAtTime(0.08,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.1);o.start();o.stop(audioCtx.currentTime+0.1);} catch(e){} }
function playTimerBeep() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(880,audioCtx.currentTime);g.gain.setValueAtTime(0.1,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.15);o.start();o.stop(audioCtx.currentTime+0.15);} catch(e){} }
function playSnip() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='triangle';o.frequency.setValueAtTime(2000,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(500,audioCtx.currentTime+0.08);g.gain.setValueAtTime(0.2,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.1);o.start();o.stop(audioCtx.currentTime+0.1);} catch(e){} }
function playBoom() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sawtooth';o.frequency.setValueAtTime(100,audioCtx.currentTime);g.gain.setValueAtTime(0.4,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.6);o.start();o.stop(audioCtx.currentTime+0.6);var o2=audioCtx.createOscillator();var g2=audioCtx.createGain();o2.connect(g2);g2.connect(audioCtx.destination);o2.type='square';o2.frequency.setValueAtTime(60,audioCtx.currentTime);g2.gain.setValueAtTime(0.3,audioCtx.currentTime);g2.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.8);o2.start();o2.stop(audioCtx.currentTime+0.8);} catch(e){} }
function playGlass() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(3000,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(200,audioCtx.currentTime+0.3);g.gain.setValueAtTime(0.15,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.3);o.start();o.stop(audioCtx.currentTime+0.3);} catch(e){} }
function playSafe() { try { initAudio(); if(!audioCtx)return; var o=audioCtx.createOscillator();var g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.type='sine';o.frequency.setValueAtTime(440,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(660,audioCtx.currentTime+0.1);g.gain.setValueAtTime(0.1,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(0.001,audioCtx.currentTime+0.2);o.start();o.stop(audioCtx.currentTime+0.2);} catch(e){} }

// PARTICLES
var pbg = document.getElementById('particlesBg');
var pctx = pbg.getContext('2d');
pbg.width = window.innerWidth; pbg.height = window.innerHeight;
window.addEventListener('resize', function() { pbg.width = window.innerWidth; pbg.height = window.innerHeight; });
var bgP = [];
for (var i = 0; i < 50; i++) bgP.push({x:Math.random()*pbg.width,y:Math.random()*pbg.height,s:Math.random()*2+0.5,sx:(Math.random()-0.5)*0.4,sy:(Math.random()-0.5)*0.4,o:Math.random()*0.3+0.1});
function drawParticles() {
    pctx.clearRect(0,0,pbg.width,pbg.height);
    for (var i=0;i<bgP.length;i++) { var p=bgP[i]; p.x+=p.sx;p.y+=p.sy; if(p.x<0)p.x=pbg.width;if(p.x>pbg.width)p.x=0;if(p.y<0)p.y=pbg.height;if(p.y>pbg.height)p.y=0; pctx.beginPath();pctx.arc(p.x,p.y,p.s,0,Math.PI*2);pctx.fillStyle='rgba(255,0,64,'+p.o+')';pctx.fill(); }
    for(var i=0;i<bgP.length;i++){for(var j=i+1;j<bgP.length;j++){var dx=bgP[i].x-bgP[j].x;var dy=bgP[i].y-bgP[j].y;var d=Math.sqrt(dx*dx+dy*dy);if(d<100){pctx.strokeStyle='rgba(255,0,64,'+(0.06*(1-d/100))+')';pctx.lineWidth=0.5;pctx.beginPath();pctx.moveTo(bgP[i].x,bgP[i].y);pctx.lineTo(bgP[j].x,bgP[j].y);pctx.stroke();}}}
    requestAnimationFrame(drawParticles);
}
drawParticles();

// CARD PREVIEWS
function drawCardPreviews() {
    var c1=document.getElementById('prevCanvas1');
    if(c1){var x=c1.getContext('2d');x.fillStyle='#020810';x.fillRect(0,0,160,90);x.strokeStyle='#00f0ff22';x.lineWidth=2;x.strokeRect(20,15,15,45);x.strokeRect(55,30,15,55);x.strokeRect(90,8,15,38);x.strokeRect(125,40,15,45);var t=Date.now()/1000;x.shadowColor='#00f0ff';x.shadowBlur=8;x.fillStyle='#00f0ff';x.beginPath();x.arc(15+Math.sin(t)*8,45,4,0,Math.PI*2);x.fill();x.shadowColor='#ffcc00';x.fillStyle='#ffcc00';x.fillRect(140,8,12,12);x.shadowBlur=0;}
    var c2=document.getElementById('prevCanvas2');
    if(c2){var x=c2.getContext('2d');x.fillStyle='#100208';x.fillRect(0,0,160,90);var t=Date.now()/800;var cs=['#ff0040','#00f0ff','#ffcc00','#00ff41'];for(var i=0;i<4;i++){var l=Math.floor(t)%4===i;x.shadowColor=l?cs[i]:'transparent';x.shadowBlur=l?12:0;x.fillStyle=l?cs[i]:'#222';x.beginPath();x.arc(20+i*40,45,14,0,Math.PI*2);x.fill();}x.shadowBlur=0;}
    var c3=document.getElementById('prevCanvas3');
    if(c3){var x=c3.getContext('2d');x.fillStyle='#021002';x.fillRect(0,0,160,90);var t=Date.now()/1000;var py=45+Math.sin(t*3)*25;x.shadowColor='#00ff41';x.shadowBlur=8;x.fillStyle='#00ff41';x.beginPath();x.moveTo(25,py);x.lineTo(38,py-6);x.lineTo(38,py+6);x.closePath();x.fill();x.shadowBlur=0;x.fillStyle='#00ff4144';x.fillRect(65,0,12,30);x.fillRect(65,60,12,30);x.fillRect(105,0,12,45);x.fillRect(105,75,12,15);}
    var c4=document.getElementById('prevCanvas4');
    if(c4){var x=c4.getContext('2d');x.fillStyle='#100800';x.fillRect(0,0,160,90);var cs4=['#ff0040','#00ff41','#ffcc00','#00f0ff','#ff8800'];for(var i=0;i<5;i++){var t=Date.now()/500;var cut=Math.floor(t)%5===i;x.strokeStyle=cut?'#333':cs4[i];x.lineWidth=cut?1:3;x.shadowColor=cut?'transparent':cs4[i];x.shadowBlur=cut?0:5;x.beginPath();x.moveTo(30,15+i*14);x.lineTo(130,15+i*14);x.stroke();}x.shadowBlur=0;x.fillStyle='#ff880088';x.font='bold 10px Orbitron';x.textAlign='center';x.fillText('💣',80,85);}
    var c5=document.getElementById('prevCanvas5');
    if(c5){var x=c5.getContext('2d');x.fillStyle='#080210';x.fillRect(0,0,160,90);var t=Date.now()/600;for(var i=0;i<5;i++){var yi=20+i*14;x.fillStyle=Math.floor(t)%5===i?'#aa44ff':'#221133';x.fillRect(20,yi,50,10);x.fillStyle=Math.floor(t)%5===i?'#aa44ff44':'#221133';x.fillRect(90,yi,50,10);}x.shadowBlur=0;}
    requestAnimationFrame(drawCardPreviews);
}
drawCardPreviews();

// SCREEN MANAGEMENT
function showScreen(id) { var s=document.querySelectorAll('.screen'); for(var i=0;i<s.length;i++) s[i].classList.remove('active'); document.getElementById(id).classList.add('active'); }
function goHome() { gameRunning=false; cancelAnimationFrame(animFrame); clearAllTimers(); removePatternListener(); showScreen('mainMenu'); }
function showCardSelect() { gameRunning=false; cancelAnimationFrame(animFrame); clearAllTimers(); removePatternListener(); playClick(); updateLivesBar(); document.getElementById('clearedCount').textContent=arenasCleared; showScreen('cardSelect'); }
function updateLivesBar() { var h=''; for(var i=0;i<playerLives;i++) h+='♥ '; document.getElementById('livesBar').textContent=h; }
function clearAllTimers() { if(window._t1){clearInterval(window._t1);window._t1=null;} if(window._t2){clearTimeout(window._t2);window._t2=null;} if(window._t3){clearInterval(window._t3);window._t3=null;} if(window._t4){clearInterval(window._t4);window._t4=null;} if(window._t5){clearInterval(window._t5);window._t5=null;} }
function removePatternListener() { if(patternKeyHandler){document.removeEventListener('keydown',patternKeyHandler);patternKeyHandler=null;} }

// TUTORIALS
var pendingArena = 0;
function startArena(num) {
    playClick(); pendingArena = num;
    var titles = ['SHADOW MAZE','PATTERN PANIC','GRAVITY SHIFT','WIRE DEFUSE','FLOOR FALL'];
    var badges = ['♠ 3','♦ 7','♣ J','♥ Q','♠ K'];
    var keysList = ['← → ↑ ↓','1 2 3 4','SPACE','CLICK','← →'];
    var contents = [
        '<p style="color:#00f0ff">► OBJECTIVE</p><p>Find the EXIT in an invisible maze.</p><br><p style="color:#00f0ff">► TWIST</p><p>Walls only glow when near!</p><br><p style="color:#ff0040">► 60 seconds</p>',
        '<p style="color:#ff0040">► OBJECTIVE</p><p>Watch circles flash. Repeat the pattern!</p><br><p style="color:#ff0040">► TWIST</p><p>ONE mistake = death!</p><br><p style="color:#ffcc00">► Clear 5 rounds</p>',
        '<p style="color:#00ff41">► OBJECTIVE</p><p>Fly through gaps. 100m to escape!</p><br><p style="color:#00ff41">► TWIST</p><p>SPACE flips gravity!</p><br><p style="color:#ff0040">► One crash = death</p>',
        '<p style="color:#ff8800">► OBJECTIVE</p><p>Defuse the bomb by cutting correct wires!</p><br><p style="color:#ff8800">► TWIST</p><p>Clues tell you which wire is safe. Wrong wire = BOOM!</p><br><p style="color:#ff0040">► 45 second timer</p>',
        '<p style="color:#aa44ff">► OBJECTIVE</p><p>Cross the glass bridge! 10 steps to freedom.</p><br><p style="color:#aa44ff">► TWIST</p><p>One tile is safe, one is FAKE. Choose LEFT or RIGHT!</p><br><p style="color:#ff0040">► Wrong tile = you fall!</p>'
    ];
    document.getElementById('tutBadge').textContent = badges[num-1];
    document.getElementById('tutTitle').textContent = titles[num-1];
    document.getElementById('tutContent').innerHTML = contents[num-1];
    var kd = document.getElementById('tutKeys'); kd.innerHTML = '';
    var ka = keysList[num-1].split(' ');
    for (var i=0;i<ka.length;i++) { var s=document.createElement('span'); s.className='key-icon'; s.textContent=ka[i]; s.style.fontSize='14px'; s.style.padding='6px 12px'; kd.appendChild(s); }
    showScreen('tutorialScreen');
}
function closeTutorial() { playClick(); if(pendingArena===1) launchArena1(); else if(pendingArena===2) launchArena2(); else if(pendingArena===3) launchArena3(); else if(pendingArena===4) launchArena4(); else if(pendingArena===5) launchArena5(); }

// DEATH / WIN
function onDeath() { if(!gameRunning)return; gameRunning=false; cancelAnimationFrame(animFrame); clearAllTimers(); removePatternListener(); playDeath(); playerLives--; if(playerLives<=0){document.getElementById('overScore').textContent=arenasCleared;setTimeout(function(){showScreen('gameOverScreen');},600);} else {var h='';for(var i=0;i<playerLives;i++)h+='♥ ';document.getElementById('deathLivesLeft').textContent=h+'remaining';setTimeout(function(){showScreen('deathScreen');},600);} }
function onWin() { if(!gameRunning)return; gameRunning=false; cancelAnimationFrame(animFrame); clearAllTimers(); removePatternListener(); playVictory(); arenasCleared++; if(arenasCleared>=TOTAL_ARENAS){setTimeout(function(){showScreen('victoryScreen');},600);}else{setTimeout(function(){showCardSelect();},600);} }
function continueGame() { playClick(); showCardSelect(); }
function restartGame() { playClick(); playerLives=3; arenasCleared=0; showScreen('mainMenu'); }

// ============================================
// ARENA 1: SHADOW MAZE
// ============================================
function launchArena1() {
    showScreen('arena1Screen'); var c=document.getElementById('canvas1'); var ctx=c.getContext('2d');
    setTimeout(function(){c.focus();},100);
    var h=''; for(var i=0;i<playerLives;i++) h+='♥'; document.getElementById('a1lives').textContent=h;
    document.getElementById('a1timer').style.color='#00f0ff';
    var time=60; document.getElementById('a1timer').textContent=time;
    clearInterval(window._t1);
    window._t1=setInterval(function(){if(!gameRunning)return;time--;document.getElementById('a1timer').textContent=time;if(time<=10){document.getElementById('a1timer').style.color='#ff0040';playTimerBeep();}if(time<=0){clearInterval(window._t1);onDeath();}},1000);
    var CELL=60,COLS=Math.floor(c.width/CELL),ROWS=Math.floor(c.height/CELL);
    var grid=[]; for(var y=0;y<ROWS;y++){grid[y]=[]; for(var x=0;x<COLS;x++) grid[y][x]=1;}
    function carve(cx,cy){grid[cy][cx]=0;var dirs=[[0,-2],[2,0],[0,2],[-2,0]].sort(function(){return Math.random()-0.5;});for(var i=0;i<dirs.length;i++){var dx=dirs[i][0],dy=dirs[i][1],nx=cx+dx,ny=cy+dy;if(nx>0&&nx<COLS-1&&ny>0&&ny<ROWS-1&&grid[ny][nx]===1){grid[cy+dy/2][cx+dx/2]=0;carve(nx,ny);}}}
    carve(1,1); var EX=COLS-2,EY=1; grid[EY][EX]=0;grid[EY][EX-1]=0;if(EY+1<ROWS)grid[EY+1][EX]=0;if(EY>0)grid[EY-1][EX]=0;
    var p={x:CELL+CELL/2,y:CELL+CELL/2,r:12,speed:2.8};var exitX=EX*CELL+CELL/2,exitY=EY*CELL+CELL/2;var trail=[];var ap=0;var st=0;
    gameRunning=true;
    function isWall(px,py){var pts=[{x:px-p.r+2,y:py-p.r+2},{x:px+p.r-2,y:py-p.r+2},{x:px-p.r+2,y:py+p.r-2},{x:px+p.r-2,y:py+p.r-2}];for(var i=0;i<pts.length;i++){var gx=Math.floor(pts[i].x/CELL),gy=Math.floor(pts[i].y/CELL);if(gx<0||gx>=COLS||gy<0||gy>=ROWS)return true;if(grid[gy][gx]===1)return true;}return false;}
    function loop(){if(!gameRunning)return;ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='#020810';ctx.fillRect(0,0,c.width,c.height);var nx=p.x,ny=p.y,moved=false;if(keys['ArrowRight']||keys['d']||keys['KeyD']){nx+=p.speed;moved=true;}if(keys['ArrowLeft']||keys['a']||keys['KeyA']){nx-=p.speed;moved=true;}if(keys['ArrowDown']||keys['s']||keys['KeyS']){ny+=p.speed;moved=true;}if(keys['ArrowUp']||keys['w']||keys['KeyW']){ny-=p.speed;moved=true;}
    if(!isWall(nx,p.y))p.x=nx;if(!isWall(p.x,ny))p.y=ny;p.x=Math.max(p.r,Math.min(c.width-p.r,p.x));p.y=Math.max(p.r,Math.min(c.height-p.r,p.y));if(moved){st++;if(st%15===0)playStep();}
    trail.push({x:p.x,y:p.y,life:1});if(trail.length>100)trail.shift();for(var i=0;i<trail.length;i++){trail[i].life-=0.01;if(trail[i].life>0){ctx.beginPath();ctx.arc(trail[i].x,trail[i].y,3,0,Math.PI*2);ctx.fillStyle='rgba(0,240,255,'+(trail[i].life*0.25)+')';ctx.fill();}}
    for(var y=0;y<ROWS;y++){for(var x=0;x<COLS;x++){if(grid[y][x]===1){var wx=x*CELL+CELL/2,wy=y*CELL+CELL/2,dist=Math.sqrt(Math.pow(p.x-wx,2)+Math.pow(p.y-wy,2));if(dist<180){var a=1-dist/180;ctx.fillStyle='rgba(0,30,60,'+(a*0.5)+')';ctx.fillRect(x*CELL,y*CELL,CELL,CELL);ctx.strokeStyle='rgba(0,240,255,'+(a*0.7)+')';ctx.lineWidth=1;ctx.strokeRect(x*CELL+1,y*CELL+1,CELL-2,CELL-2);}}}}
    ap+=0.05;var angle=Math.atan2(exitY-p.y,exitX-p.x),ax=p.x+Math.cos(angle)*60,ay=p.y+Math.sin(angle)*60;ctx.save();ctx.translate(ax,ay);ctx.rotate(angle);ctx.fillStyle='rgba(255,204,0,'+(Math.abs(Math.sin(ap))*0.6)+')';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-8,-6);ctx.lineTo(-8,6);ctx.closePath();ctx.fill();ctx.restore();
    var pulse=Math.sin(Date.now()/400)*0.3+0.7;ctx.shadowColor='#ffcc00';ctx.shadowBlur=30;ctx.fillStyle='rgba(255,204,0,'+pulse+')';ctx.beginPath();ctx.arc(exitX,exitY,16,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    ctx.shadowColor='#00f0ff';ctx.shadowBlur=25;ctx.fillStyle='#00f0ff';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,p.y,p.r*0.35,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;
    var ed=Math.sqrt(Math.pow(p.x-exitX,2)+Math.pow(p.y-exitY,2));if(ed<200){document.getElementById('a1hint').textContent='🔥 EXIT nearby!';document.getElementById('a1hint').style.color='#ffcc00';}
    if(ed<20){clearInterval(window._t1);onWin();return;}animFrame=requestAnimationFrame(loop);}
    loop();
}

// ============================================
// ARENA 2: PATTERN PANIC (same as before)
// ============================================
function launchArena2() {
    showScreen('arena2Screen'); var c=document.getElementById('canvas2'); var ctx=c.getContext('2d');
    setTimeout(function(){c.focus();},100);
    var h=''; for(var i=0;i<playerLives;i++) h+='♥'; document.getElementById('a2lives').textContent=h;
    var circles=[{name:'RED',fill:'#ff0040',dim:'#1a0008',key:'1',x:200,y:230,r:65},{name:'BLUE',fill:'#00f0ff',dim:'#001520',key:'2',x:400,y:230,r:65},{name:'YELLOW',fill:'#ffcc00',dim:'#1a1500',key:'3',x:650,y:230,r:65},{name:'GREEN',fill:'#00ff41',dim:'#001a08',key:'4',x:900,y:230,r:65}];
    var pattern=[],playerInput=[],round=1,MAX_R=5,phase='watching',activeFlash=-1,canInput=false,isDead=false;
    document.getElementById('a2round').textContent='Round '+round;
    function setH(m,c){document.getElementById('a2hint').textContent=m;document.getElementById('a2hint').style.color=c;}
    function addP(){pattern.push(Math.floor(Math.random()*4));}
    function showP(){phase='watching';canInput=false;activeFlash=-1;setH('👁 Watch...','#ffcc00');var idx=0;function doF(){if(isDead||!gameRunning)return;if(idx<pattern.length){activeFlash=pattern[idx];playPatternNote(pattern[idx]);idx++;setTimeout(function(){activeFlash=-1;setTimeout(doF,300);},400);}else{activeFlash=-1;setTimeout(function(){if(isDead||!gameRunning)return;phase='input';canInput=true;playerInput=[];setH('🎮 Your turn! 1 2 3 4','#00f0ff');},500);}}setTimeout(doF,600);}
    function handleI(idx){if(!canInput||phase!=='input'||isDead||!gameRunning)return;activeFlash=idx;playPatternNote(idx);setTimeout(function(){activeFlash=-1;},300);playerInput.push(idx);if(playerInput[playerInput.length-1]!==pattern[playerInput.length-1]){isDead=true;canInput=false;playWrong();setH('✕ WRONG!','#ff0040');setTimeout(function(){onDeath();},800);return;}
    if(playerInput.length===pattern.length){canInput=false;playCorrect();round++;if(round>MAX_R){setH('✓ CLEARED!','#ffcc00');setTimeout(function(){onWin();},800);return;}document.getElementById('a2round').textContent='Round '+round;setH('✓ Next round...','#00ff41');addP();setTimeout(function(){if(!isDead&&gameRunning)showP();},1500);}}
    removePatternListener();patternKeyHandler=function(e){if(e.key==='1')handleI(0);if(e.key==='2')handleI(1);if(e.key==='3')handleI(2);if(e.key==='4')handleI(3);};document.addEventListener('keydown',patternKeyHandler);
    c.onclick=function(e){var r=c.getBoundingClientRect();var sx=c.width/r.width,sy=c.height/r.height;var mx=(e.clientX-r.left)*sx,my=(e.clientY-r.top)*sy;for(var i=0;i<circles.length;i++){var dx=mx-circles[i].x,dy=my-circles[i].y;if(Math.sqrt(dx*dx+dy*dy)<circles[i].r){handleI(i);break;}}};
    addP();setTimeout(function(){showP();},800);gameRunning=true;
    function loop(){if(!gameRunning){removePatternListener();return;}ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='#050008';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#ffffff08';ctx.lineWidth=1;ctx.beginPath();ctx.arc(c.width/2,230,300,0,Math.PI*2);ctx.stroke();
    for(var i=0;i<circles.length;i++){var col=circles[i],lit=activeFlash===i;if(lit){ctx.shadowColor=col.fill;ctx.shadowBlur=50;ctx.strokeStyle=col.fill+'88';ctx.lineWidth=4;ctx.beginPath();ctx.arc(col.x,col.y,col.r+15,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;}ctx.shadowColor=lit?col.fill:'transparent';ctx.shadowBlur=lit?40:0;ctx.fillStyle=lit?col.fill:col.dim;ctx.beginPath();ctx.arc(col.x,col.y,col.r,0,Math.PI*2);ctx.fill();ctx.strokeStyle=lit?col.fill:'#333';ctx.lineWidth=2;ctx.stroke();ctx.shadowBlur=0;ctx.fillStyle=lit?'#000':'#444';ctx.font='bold 28px Orbitron,sans-serif';ctx.textAlign='center';ctx.fillText(col.key,col.x,col.y+10);}
    for(var i=0;i<MAX_R;i++){ctx.beginPath();ctx.arc(c.width/2-40+i*20,450,i<round-1?6:5,0,Math.PI*2);ctx.fillStyle=i<round-1?'#ffcc00':i===round-1?'#fff':'#1a1a1a';ctx.fill();}
    animFrame=requestAnimationFrame(loop);}loop();
}

// ============================================
// ARENA 3: GRAVITY SHIFT (same as before)
// ============================================
function launchArena3() {
    showScreen('arena3Screen'); var c=document.getElementById('canvas3'); var ctx=c.getContext('2d');
    setTimeout(function(){c.focus();},100);
    var h=''; for(var i=0;i<playerLives;i++) h+='♥'; document.getElementById('a3lives').textContent=h;
    var ship={x:120,y:250,w:24,h:18,vy:0,gd:1,grav:0.28};var SCROLL=3.5,dist=0,TARGET=100,obs=[],of=0,SE=100,sp=false,trail=[],stars=[];
    for(var i=0;i<80;i++) stars.push({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.5+0.5,o:Math.random()*0.4+0.1});
    gameRunning=true;
    function spawn(){var gH=130+Math.random()*50,gY=40+Math.random()*(c.height-gH-80);obs.push({x:c.width+10,gY:gY,gH:gH,w:28,hue:120+Math.random()*60,passed:false});}
    function loop(){if(!gameRunning)return;ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle='#000a00';ctx.fillRect(0,0,c.width,c.height);
    for(var i=0;i<stars.length;i++){ctx.fillStyle='rgba(255,255,255,'+stars[i].o+')';ctx.beginPath();ctx.arc(stars[i].x,stars[i].y,stars[i].r,0,Math.PI*2);ctx.fill();}
    ctx.strokeStyle='rgba(0,60,0,0.3)';ctx.lineWidth=1;var go=(dist*SCROLL*10)%60;for(var x=-go;x<c.width;x+=60){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,c.height);ctx.stroke();}for(var y=0;y<c.height;y+=60){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(c.width,y);ctx.stroke();}
    var fp=keys[' ']||keys['Space']||keys['ArrowUp']||keys['KeyW'];if(fp&&!sp){ship.gd*=-1;ship.vy=ship.gd*-4;sp=true;playFlip();for(var i=0;i<10;i++)trail.push({x:ship.x+ship.w/2,y:ship.y+ship.h/2,vx:-1-Math.random()*2,vy:(Math.random()-0.5)*4,life:1,burst:true});}if(!fp)sp=false;
    ship.vy+=ship.grav*ship.gd;ship.vy=Math.max(-8,Math.min(8,ship.vy));ship.y+=ship.vy;if(ship.y<=5||ship.y+ship.h>=c.height-5){onDeath();return;}
    dist+=SCROLL*0.016;document.getElementById('a3score').textContent=Math.floor(dist)+'m';of++;if(of>=SE){spawn();of=0;}
    for(var i=obs.length-1;i>=0;i--){var o=obs[i];o.x-=SCROLL;if(o.x<-o.w){obs.splice(i,1);continue;}var col='hsl('+o.hue+',100%,50%)';ctx.shadowColor=col;ctx.shadowBlur=8;ctx.fillStyle=col+'33';ctx.fillRect(o.x,0,o.w,o.gY);ctx.strokeStyle=col;ctx.lineWidth=2;ctx.strokeRect(o.x,0,o.w,o.gY);var bY=o.gY+o.gH;ctx.fillStyle=col+'33';ctx.fillRect(o.x,bY,o.w,c.height-bY);ctx.strokeRect(o.x,bY,o.w,c.height-bY);ctx.shadowBlur=0;var sx=ship.x+3,sy=ship.y+3,sw=ship.w-6,sh=ship.h-6;if(sx+sw>o.x&&sx<o.x+o.w){if(sy<o.gY||sy+sh>o.gY+o.gH){onDeath();return;}if(!o.passed){o.passed=true;playPass();}}}
    trail.push({x:ship.x,y:ship.y+ship.h/2,vx:-1.5-Math.random(),vy:(Math.random()-0.5)*1.5,life:1,burst:false});for(var i=trail.length-1;i>=0;i--){var t=trail[i];t.x+=t.vx;t.y+=t.vy;t.life-=t.burst?0.05:0.03;if(t.life<=0){trail.splice(i,1);continue;}var tc=ship.gd===1?'0,255,65':'255,100,0';ctx.fillStyle='rgba('+tc+','+(t.life*0.6)+')';ctx.fillRect(t.x-1.5,t.y-1.5,3,3);}
    var sc=ship.gd===1?'#00ff41':'#ff6600';ctx.shadowColor=sc;ctx.shadowBlur=20;ctx.fillStyle=sc;ctx.beginPath();ctx.moveTo(ship.x+ship.w,ship.y+ship.h/2);ctx.lineTo(ship.x,ship.y);ctx.lineTo(ship.x,ship.y+ship.h);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ship.x+8,ship.y+ship.h/2,4,0,Math.PI*2);ctx.fill();
    var prog=Math.min(1,dist/TARGET);ctx.fillStyle='#0a0a0a';ctx.fillRect(c.width-220,10,200,14);ctx.fillStyle=sc;ctx.fillRect(c.width-220,10,200*prog,14);ctx.strokeStyle='#333';ctx.lineWidth=1;ctx.strokeRect(c.width-220,10,200,14);
    if(dist>=TARGET){onWin();return;}animFrame=requestAnimationFrame(loop);}loop();
}

// ============================================
// ARENA 4: WIRE DEFUSE 💣
// ============================================
// ============================================
// ARENA 4: WIRE DEFUSE 💣 (HARD VERSION)
// ============================================
function launchArena4() {
    showScreen('arena4Screen'); var c=document.getElementById('canvas4'); var ctx=c.getContext('2d');
    setTimeout(function(){c.focus();},100);
    var h=''; for(var i=0;i<playerLives;i++) h+='♥'; document.getElementById('a4lives').textContent=h;

    var allColors = [
        {fill:'#ff0040',name:'RED',dim:'#330010'},
        {fill:'#00f0ff',name:'BLUE',dim:'#001520'},
        {fill:'#ffcc00',name:'YELLOW',dim:'#1a1500'},
        {fill:'#00ff41',name:'GREEN',dim:'#001a08'},
        {fill:'#ff8800',name:'ORANGE',dim:'#1a0f00'},
        {fill:'#aa44ff',name:'PURPLE',dim:'#0f0518'}
    ];

    // Shuffle colors each game
    allColors.sort(function(){return Math.random()-0.5;});

    var numWires = 6;
    var wires = [];
    var totalToCut = 3;
    var currentCut = 0;
    var bombDefused = false;
    var exploded = false;

    // Pick 3 random safe wires in specific order
    var allIndices = [];
    for(var i=0;i<numWires;i++) allIndices.push(i);
    allIndices.sort(function(){return Math.random()-0.5;});
    var safeOrder = allIndices.slice(0,totalToCut);

    for(var i=0;i<numWires;i++){
        wires.push({
            y: 75+i*62,
            color: allColors[i].fill,
            name: allColors[i].name,
            dim: allColors[i].dim,
            cut: false,
            isSafe: safeOrder.indexOf(i)!==-1,
            order: safeOrder.indexOf(i),
            hover: false
        });
    }

    // CRYPTIC CLUE SYSTEM
    var clues = [];
    var shownClueIndex = 0;

    // Generate clues - mix of helpful and misleading
    function generateClues(){
        var result = [];
        var firstSafe = safeOrder[0];
        var secondSafe = safeOrder[1];
        var thirdSafe = safeOrder[2];

        // Find unsafe wires for misleading clues
        var unsafeWires = [];
        for(var i=0;i<numWires;i++){
            if(safeOrder.indexOf(i)===-1) unsafeWires.push(i);
        }

        // CLUE TYPE 1: Position hint
        var posClues = [
            'The first cut is in the TOP half',
            'The first cut is in the BOTTOM half',
            'Start from wire #'+(firstSafe+1),
            'Wire #'+(firstSafe+1)+' hides the truth'
        ];
        if(firstSafe < 3){
            result.push({text:posClues[0], helpful:true});
        } else {
            result.push({text:posClues[1], helpful:true});
        }

        // CLUE TYPE 2: Color elimination
        var randomUnsafe = unsafeWires[Math.floor(Math.random()*unsafeWires.length)];
        result.push({
            text:'DO NOT touch '+wires[randomUnsafe].name+' wire',
            helpful:true
        });

        // CLUE TYPE 3: Riddle based clue
        var colorRiddles = {
            'RED':'The color of blood is your friend',
            'BLUE':'The sky holds the answer',
            'YELLOW':'Gold leads the way',
            'GREEN':'Nature knows the path',
            'ORANGE':'Sunset wire saves you',
            'PURPLE':'Royalty will set you free'
        };
        result.push({
            text:colorRiddles[wires[firstSafe].name],
            helpful:true
        });

        // CLUE TYPE 4: Neighbor hint
        if(firstSafe > 0){
            result.push({
                text:'The first cut is BELOW wire #'+firstSafe,
                helpful:true
            });
        } else {
            result.push({
                text:'Start at the very TOP',
                helpful:true
            });
        }

        // CLUE TYPE 5: MISLEADING CLUE (TRAP!)
        var lieWire = unsafeWires[Math.floor(Math.random()*unsafeWires.length)];
        result.push({
            text:'⚠ '+wires[lieWire].name+' wire looks safe... trust it?',
            helpful:false,
            isLie:true
        });

        // CLUE TYPE 6: Second wire hint
        result.push({
            text:'After first cut, look for '+wires[secondSafe].name,
            helpful:true
        });

        // CLUE TYPE 7: Odd/Even hint
        if((firstSafe+1)%2===0){
            result.push({text:'First cut is an EVEN numbered wire', helpful:true});
        } else {
            result.push({text:'First cut is an ODD numbered wire', helpful:true});
        }

        // CLUE TYPE 8: Another misleading
        var lie2 = unsafeWires[Math.floor(Math.random()*unsafeWires.length)];
        result.push({
            text:'⚠ Some say wire #'+(lie2+1)+' is the key...',
            helpful:false,
            isLie:true
        });

        // Shuffle clues
        result.sort(function(){return Math.random()-0.5;});
        return result;
    }

    clues = generateClues();

    // Show first clue
    var currentClueIdx = 0;
    var clueTimer = 0;
    function updateClue(){
        var cl = clues[currentClueIdx];
        var prefix = cl.isLie ? '⚠ CLUE: ' : '💡 CLUE: ';
        document.getElementById('a4hint').textContent = prefix + cl.text;
        document.getElementById('a4hint').style.color = cl.isLie ? '#ff8800' : '#ffcc00';
    }
    updateClue();

    // Timer
    var time = 45;
    document.getElementById('a4timer').textContent = time;
    document.getElementById('a4timer').style.color = '#ff8800';
    clearInterval(window._t4);
    window._t4 = setInterval(function(){
        if(!gameRunning)return;
        time--;
        document.getElementById('a4timer').textContent = time;

        // Rotate clues every 8 seconds
        clueTimer++;
        if(clueTimer >= 8){
            clueTimer = 0;
            currentClueIdx = (currentClueIdx+1) % clues.length;
            updateClue();
        }

        if(time<=10){document.getElementById('a4timer').style.color='#ff0040';playTimerBeep();}
        if(time<=0){clearInterval(window._t4);playBoom();exploded=true;setTimeout(function(){onDeath();},800);}
    },1000);

    gameRunning = true;

    // Track mouse position for hover effect
    var mouseX = 0, mouseY = 0;
    c.onmousemove = function(e){
        var rect = c.getBoundingClientRect();
        mouseX = (e.clientX-rect.left)*(c.width/rect.width);
        mouseY = (e.clientY-rect.top)*(c.height/rect.height);
    };

    // Click handler
    c.onclick = function(e){
        if(!gameRunning||bombDefused||exploded) return;
        var rect = c.getBoundingClientRect();
        var mx = (e.clientX-rect.left)*(c.width/rect.width);
        var my = (e.clientY-rect.top)*(c.height/rect.height);

        for(var i=0;i<wires.length;i++){
            if(wires[i].cut) continue;
            if(my > wires[i].y-18 && my < wires[i].y+18 && mx > 200 && mx < 900){
                if(i === safeOrder[currentCut]){
                    // CORRECT!
                    wires[i].cut = true;
                    playSnip();
                    currentCut++;

                    if(currentCut >= totalToCut){
                        bombDefused = true;
                        clearInterval(window._t4);
                        document.getElementById('a4hint').textContent = '✓ BOMB DEFUSED!';
                        document.getElementById('a4hint').style.color = '#00ff41';
                        setTimeout(function(){onWin();},1000);
                    } else {
                        // Show next phase clue
                        if(currentCut === 1){
                            var found = false;
                            for(var j=0;j<clues.length;j++){
                                if(clues[j].text.indexOf(wires[safeOrder[1]].name)!==-1 && clues[j].helpful){
                                    currentClueIdx = j;
                                    found = true;
                                    break;
                                }
                            }
                            if(!found) currentClueIdx = (currentClueIdx+1)%clues.length;
                        }
                        updateClue();
                    }
                } else {
                    // WRONG!
                    wires[i].cut = true;
                    playBoom();
                    exploded = true;
                    clearInterval(window._t4);
                    document.getElementById('a4hint').textContent = '💥 WRONG WIRE! BOOM!';
                    document.getElementById('a4hint').style.color = '#ff0040';
                    setTimeout(function(){onDeath();},800);
                }
                break;
            }
        }
    };

    // Sparks particles
    var sparks = [];

    function loop(){
        if(!gameRunning) return;
        ctx.clearRect(0,0,c.width,c.height);
        ctx.fillStyle='#0a0500';
        ctx.fillRect(0,0,c.width,c.height);

        // Bomb casing
        ctx.fillStyle='#111';
        ctx.strokeStyle='#ff880022';
        ctx.lineWidth=2;
        ctx.fillRect(100,30,900,440);
        ctx.strokeRect(100,30,900,440);

        // Inner panel lines
        ctx.strokeStyle='#1a1a1a';
        ctx.lineWidth=1;
        for(var i=0;i<20;i++){
            ctx.beginPath();
            ctx.moveTo(100,30+i*23);
            ctx.lineTo(1000,30+i*23);
            ctx.stroke();
        }

        // Bomb timer display
        ctx.fillStyle='#000';
        ctx.fillRect(420,35,260,55);
        ctx.strokeStyle= time<=10?'#ff0040':'#ff8800';
        ctx.lineWidth=2;
        ctx.strokeRect(420,35,260,55);

        // Timer text with flicker
        var timerFlicker = time<=10 ? (Math.sin(Date.now()/100)>0?1:0.5) : 1;
        ctx.globalAlpha = timerFlicker;
        ctx.fillStyle = time<=10?'#ff0040':'#ff8800';
        ctx.font = 'bold 32px Orbitron,sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('⏱ '+time+'s', 550, 72);
        ctx.globalAlpha = 1;

        // Cuts remaining
        ctx.fillStyle='#444';
        ctx.font='11px Orbitron,sans-serif';
        ctx.fillText('CUTS REMAINING: '+(totalToCut-currentCut), 550, 470);

        // Cut progress bar
        ctx.fillStyle='#1a1a1a';
        ctx.fillRect(400,475,300,8);
        ctx.fillStyle='#00ff41';
        ctx.fillRect(400,475,300*(currentCut/totalToCut),8);
        ctx.strokeStyle='#333';
        ctx.lineWidth=1;
        ctx.strokeRect(400,475,300,8);

        // Draw wires
        for(var i=0;i<wires.length;i++){
            var w = wires[i];

            // Check hover
            w.hover = (!w.cut && !bombDefused && !exploded &&
                       mouseY>w.y-18 && mouseY<w.y+18 &&
                       mouseX>200 && mouseX<900);

            if(w.cut){
                // Cut wire - two halves with gap
                ctx.strokeStyle='#222';
                ctx.lineWidth=2;
                ctx.setLineDash([4,8]);
                ctx.beginPath();ctx.moveTo(200,w.y);ctx.lineTo(480,w.y);ctx.stroke();
                ctx.beginPath();ctx.moveTo(620,w.y);ctx.lineTo(900,w.y);ctx.stroke();
                ctx.setLineDash([]);

                // Spark at cut point
                if(Math.random()<0.1 && !bombDefused){
                    sparks.push({
                        x:550+Math.random()*20-10,
                        y:w.y,
                        vx:(Math.random()-0.5)*6,
                        vy:(Math.random()-0.5)*6,
                        life:1,
                        color:w.color
                    });
                }

                // Status text
                if(w.isSafe){
                    ctx.fillStyle='#00ff41';
                    ctx.font='bold 12px Orbitron';
                    ctx.textAlign='center';
                    ctx.fillText('✓ DEFUSED',550,w.y+4);
                } else {
                    ctx.fillStyle='#ff0040';
                    ctx.font='bold 12px Orbitron';
                    ctx.textAlign='center';
                    ctx.fillText('✕ WRONG',550,w.y+4);
                }
            } else {
                // Live wire
                var wobble = Math.sin(Date.now()/400+i*1.5)*4;
                var wireGlow = w.hover ? 20 : 8;

                // Hover highlight zone
                if(w.hover){
                    ctx.fillStyle = w.color+'15';
                    ctx.fillRect(200,w.y-18,700,36);

                    // Scissors icon
                    ctx.fillStyle='#fff';
                    ctx.font='18px sans-serif';
                    ctx.textAlign='left';
                    ctx.fillText('✂',160,w.y+6);
                }

                // Wire shadow
                ctx.shadowColor = w.color;
                ctx.shadowBlur = wireGlow;
                ctx.strokeStyle = w.color;
                ctx.lineWidth = w.hover ? 8 : 5;
                ctx.beginPath();
                ctx.moveTo(200,w.y);

                // Wavy wire
                for(var wx=200;wx<900;wx+=20){
                    var wy = w.y + Math.sin((wx+Date.now()/200)/30+i)*wobble;
                    ctx.lineTo(wx,wy);
                }
                ctx.lineTo(900,w.y);
                ctx.stroke();
                ctx.shadowBlur=0;

                // Connection points (circles at each end)
                ctx.fillStyle = w.color;
                ctx.beginPath();ctx.arc(200,w.y,8,0,Math.PI*2);ctx.fill();
                ctx.beginPath();ctx.arc(900,w.y,8,0,Math.PI*2);ctx.fill();

                // Wire label
                ctx.fillStyle = w.hover ? '#fff' : '#888';
                ctx.font = (w.hover?'bold ':'')+'12px Orbitron,sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText('#'+(i+1)+' '+w.name, 190, w.y+4);
            }
        }

        // Draw sparks
        for(var i=sparks.length-1;i>=0;i--){
            var s=sparks[i];
            s.x+=s.vx; s.y+=s.vy; s.life-=0.05;
            s.vy+=0.2;
            if(s.life<=0){sparks.splice(i,1);continue;}
            ctx.fillStyle=s.color;
            ctx.globalAlpha=s.life;
            ctx.fillRect(s.x-1,s.y-1,3,3);
            ctx.globalAlpha=1;
        }

        // Explosion effect
        if(exploded){
            var boom = Math.min(1,(Date.now()%1000)/500);
            ctx.fillStyle='rgba(255,68,0,'+(0.5-boom*0.5)+')';
            ctx.fillRect(0,0,c.width,c.height);
            ctx.fillStyle='rgba(255,255,0,'+(0.3-boom*0.3)+')';
            ctx.beginPath();
            ctx.arc(550,250,boom*300,0,Math.PI*2);
            ctx.fill();
        }

        // Clue type indicator
        var cl = clues[currentClueIdx];
        if(cl && cl.isLie){
            ctx.fillStyle='#ff880044';
            ctx.fillRect(100,30,10,440);
            ctx.fillRect(990,30,10,440);
        }

        // Warning text for lies
        ctx.fillStyle='#333';
        ctx.font='10px Rajdhani,sans-serif';
        ctx.textAlign='center';
        ctx.fillText('⚠ Some clues may be LIES. Think carefully.', 550, 495);

        animFrame = requestAnimationFrame(loop);
    }
    loop();
}
// ============================================
// ARENA 5: FLOOR FALL (Glass Bridge)
// ============================================
function launchArena5() {
    showScreen('arena5Screen'); var c=document.getElementById('canvas5'); var ctx=c.getContext('2d');
    setTimeout(function(){c.focus();},100);
    var h=''; for(var i=0;i<playerLives;i++) h+='♥'; document.getElementById('a5lives').textContent=h;

    var STEPS = 10;
    var currentStep = 0;
    var tiles = [];
    var playerPos = -1; // -1=not on bridge yet
    var choosing = false;
    var fallen = false;
    var won = false;

    // Generate tiles (left or right is safe)
    for (var i = 0; i < STEPS; i++) {
        var safeIsLeft = Math.random() > 0.5;
        tiles.push({
            leftSafe: safeIsLeft,
            revealed: false,
            broken: false,
            chosen: -1 // 0=left, 1=right
        });
    }

    var fallingY = 0;
    var shakeAmount = 0;
    document.getElementById('a5step').textContent = 'Step 0/' + STEPS;

    // Start choosing
    choosing = true;
    document.getElementById('a5hint').textContent = '🔲 Press LEFT (←) or RIGHT (→) arrow to choose a tile';
    document.getElementById('a5hint').style.color = '#aa44ff';

    gameRunning = true;

    // Key handler for choosing
    var choiceHandler = function(e) {
        if (!choosing || !gameRunning || fallen || won) return;
        var choice = -1;
        if (e.key === 'ArrowLeft' || e.key === 'a') choice = 0; // left
        if (e.key === 'ArrowRight' || e.key === 'd') choice = 1; // right

        if (choice === -1) return;

        var tile = tiles[currentStep];
        tile.chosen = choice;
        tile.revealed = true;

        var safe = (choice === 0 && tile.leftSafe) || (choice === 1 && !tile.leftSafe);

        if (safe) {
            playSafe();
            currentStep++;
            document.getElementById('a5step').textContent = 'Step ' + currentStep + '/' + STEPS;
            shakeAmount = 3;

            if (currentStep >= STEPS) {
                // WIN!
                won = true;
                choosing = false;
                document.removeEventListener('keydown', choiceHandler);
                document.getElementById('a5hint').textContent = '✓ YOU CROSSED THE BRIDGE!';
                document.getElementById('a5hint').style.color = '#ffcc00';
                setTimeout(function() { onWin(); }, 1200);
            } else {
                document.getElementById('a5hint').textContent = '✓ Safe! Step ' + (currentStep + 1) + ' - Choose LEFT or RIGHT';
            }
        } else {
            // FALL!
            playGlass();
            tile.broken = true;
            fallen = true;
            choosing = false;
            shakeAmount = 15;
            document.removeEventListener('keydown', choiceHandler);
            document.getElementById('a5hint').textContent = '💀 WRONG TILE! You fell!';
            document.getElementById('a5hint').style.color = '#ff0040';
            setTimeout(function() { onDeath(); }, 1500);
        }
    };
    document.addEventListener('keydown', choiceHandler);

    // Click handler
    c.onclick = function(e) {
        if (!choosing || !gameRunning || fallen || won) return;
        var rect = c.getBoundingClientRect();
        var mx = (e.clientX - rect.left) * (c.width / rect.width);
        if (mx < c.width / 2) {
            choiceHandler({ key: 'ArrowLeft' });
        } else {
            choiceHandler({ key: 'ArrowRight' });
        }
    };

    function loop() {
        if (!gameRunning) {
            document.removeEventListener('keydown', choiceHandler);
            return;
        }

        // Shake
        var sx = 0, sy = 0;
        if (shakeAmount > 0) {
            sx = (Math.random() - 0.5) * shakeAmount;
            sy = (Math.random() - 0.5) * shakeAmount;
            shakeAmount *= 0.9;
            if (shakeAmount < 0.5) shakeAmount = 0;
        }

        ctx.save();
        ctx.translate(sx, sy);
        ctx.clearRect(-10, -10, c.width + 20, c.height + 20);
        ctx.fillStyle = '#050010';
        ctx.fillRect(0, 0, c.width, c.height);

        // Abyss below
        var abyssGrad = ctx.createLinearGradient(0, 350, 0, c.height);
        abyssGrad.addColorStop(0, '#050010');
        abyssGrad.addColorStop(1, '#000000');
        ctx.fillStyle = abyssGrad;
        ctx.fillRect(0, 350, c.width, c.height - 350);

        // Draw bridge tiles
        var tileW = 80, tileH = 60, gap = 15;
        var startX = (c.width - STEPS * (tileW + gap)) / 2;
        var bridgeY = 200;

        for (var i = 0; i < STEPS; i++) {
            var tx = startX + i * (tileW + gap);
            var tile = tiles[i];

            // Left tile
            var leftX = tx;
            var leftY = bridgeY;

            // Right tile
            var rightX = tx;
            var rightY = bridgeY + tileH + 20;

            if (tile.revealed) {
                if (tile.chosen === 0) {
                    // Left was chosen
                    if (tile.leftSafe) {
                        // Safe - solid
                        ctx.shadowColor = '#aa44ff';
                        ctx.shadowBlur = 15;
                        ctx.fillStyle = '#aa44ff55';
                        ctx.fillRect(leftX, leftY, tileW, tileH);
                        ctx.strokeStyle = '#aa44ff';
                        ctx.lineWidth = 2;
                        ctx.strokeRect(leftX, leftY, tileW, tileH);
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = '#00ff41';
                        ctx.font = '10px Orbitron';
                        ctx.textAlign = 'center';
                        ctx.fillText('SAFE', leftX + tileW / 2, leftY + tileH / 2 + 4);
                    } else {
                        // Broken!
                        ctx.strokeStyle = '#ff004066';
                        ctx.lineWidth = 1;
                        ctx.setLineDash([3, 5]);
                        ctx.strokeRect(leftX, leftY, tileW, tileH);
                        ctx.setLineDash([]);
                        ctx.fillStyle = '#ff0040';
                        ctx.font = '10px Orbitron';
                        ctx.textAlign = 'center';
                        ctx.fillText('FAKE', leftX + tileW / 2, leftY + tileH / 2 + 4);
                    }
                    // Other tile (not chosen) - dim
                    ctx.fillStyle = '#111';
                    ctx.fillRect(rightX, rightY, tileW, tileH);
                    ctx.strokeStyle = '#333';
                    ctx.lineWidth = 1;
                    ctx.strokeRect(rightX, rightY, tileW, tileH);
                    if (!tile.leftSafe) {
                        ctx.fillStyle = '#00ff4166';
                        ctx.font = '9px Orbitron';
                        ctx.fillText('was safe', rightX + tileW / 2, rightY + tileH / 2 + 4);
                    }
                } else {
                    // Right was chosen
                    if (!tile.leftSafe) {
                        ctx.shadowColor = '#aa44ff';
                        ctx.shadowBlur = 15;
                        ctx.fillStyle = '#aa44ff55';
                        ctx.fillRect(rightX, rightY, tileW, tileH);
                        ctx.strokeStyle = '#aa44ff';
                        ctx.lineWidth = 2;
                        ctx.strokeRect(rightX, rightY, tileW, tileH);
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = '#00ff41';
                        ctx.font = '10px Orbitron';
                        ctx.textAlign = 'center';
                        ctx.fillText('SAFE', rightX + tileW / 2, rightY + tileH / 2 + 4);
                    } else {
                        ctx.strokeStyle = '#ff004066';
                        ctx.lineWidth = 1;
                        ctx.setLineDash([3, 5]);
                        ctx.strokeRect(rightX, rightY, tileW, tileH);
                        ctx.setLineDash([]);
                        ctx.fillStyle = '#ff0040';
                        ctx.font = '10px Orbitron';
                        ctx.textAlign = 'center';
                        ctx.fillText('FAKE', rightX + tileW / 2, rightY + tileH / 2 + 4);
                    }
                    ctx.fillStyle = '#111';
                    ctx.fillRect(leftX, leftY, tileW, tileH);
                    ctx.strokeStyle = '#333';
                    ctx.lineWidth = 1;
                    ctx.strokeRect(leftX, leftY, tileW, tileH);
                    if (tile.leftSafe) {
                        ctx.fillStyle = '#00ff4166';
                        ctx.font = '9px Orbitron';
                        ctx.fillText('was safe', leftX + tileW / 2, leftY + tileH / 2 + 4);
                    }
                }
            } else if (i === currentStep && !fallen && !won) {
                // Current choice - glowing
                var glow = Math.sin(Date.now() / 300) * 0.3 + 0.7;
                ctx.shadowColor = '#aa44ff';
                ctx.shadowBlur = 20 * glow;
                ctx.fillStyle = 'rgba(170,68,255,' + (glow * 0.3) + ')';
                ctx.fillRect(leftX, leftY, tileW, tileH);
                ctx.strokeStyle = '#aa44ff';
                ctx.lineWidth = 2;
                ctx.strokeRect(leftX, leftY, tileW, tileH);
                ctx.fillStyle = 'rgba(170,68,255,' + (glow * 0.3) + ')';
                ctx.fillRect(rightX, rightY, tileW, tileH);
                ctx.strokeRect(rightX, rightY, tileW, tileH);
                ctx.shadowBlur = 0;

                ctx.fillStyle = '#fff';
                ctx.font = '10px Orbitron';
                ctx.textAlign = 'center';
                ctx.fillText('LEFT ←', leftX + tileW / 2, leftY + tileH / 2 + 4);
                ctx.fillText('RIGHT →', rightX + tileW / 2, rightY + tileH / 2 + 4);
            } else {
                // Future tiles - dim
                ctx.fillStyle = '#0a0515';
                ctx.fillRect(leftX, leftY, tileW, tileH);
                ctx.strokeStyle = '#aa44ff22';
                ctx.lineWidth = 1;
                ctx.strokeRect(leftX, leftY, tileW, tileH);
                ctx.fillStyle = '#0a0515';
                ctx.fillRect(rightX, rightY, tileW, tileH);
                ctx.strokeRect(rightX, rightY, tileW, tileH);
            }

            // Step number
            ctx.fillStyle = '#333';
            ctx.font = '9px Orbitron';
            ctx.textAlign = 'center';
            ctx.fillText('' + (i + 1), tx + tileW / 2, bridgeY - 8);
        }

        // Player figure
        if (!fallen) {
            var playerX;
            if (currentStep === 0) {
                playerX = startX - 40;
            } else {
                playerX = startX + (currentStep - 1) * (tileW + gap) + tileW / 2;
            }
            var playerY = bridgeY - 40;
            ctx.shadowColor = '#ffffff';
            ctx.shadowBlur = 15;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(playerX, playerY, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(playerX - 4, playerY + 10, 8, 20);
            ctx.shadowBlur = 0;
        } else {
            // Falling animation
            fallingY += 5;
            var playerX = startX + (currentStep) * (tileW + gap) + tileW / 2;
            var playerY = bridgeY + fallingY;
            ctx.fillStyle = 'rgba(255,255,255,' + Math.max(0, 1 - fallingY / 200) + ')';
            ctx.beginPath();
            ctx.arc(playerX, playerY, 10, 0, Math.PI * 2);
            ctx.fill();
        }

        // Labels
        ctx.fillStyle = '#aa44ff55';
        ctx.font = '11px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText('← LEFT TILES', c.width / 2, bridgeY - 25);
        ctx.fillText('→ RIGHT TILES', c.width / 2, bridgeY + tileH + 15 + tileH + 30);

        // Progress
        ctx.fillStyle = '#333';
        ctx.font = '11px Orbitron';
        ctx.fillText(currentStep + ' / ' + STEPS + ' steps crossed', c.width / 2, c.height - 15);

        ctx.restore();
        animFrame = requestAnimationFrame(loop);
    }
    loop();
}