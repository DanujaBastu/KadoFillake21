/* Ilustrasi botani digambar lokal agar buku juga bisa dibuka tanpa internet. */
function drawBouquet(canvas, variant = "cover") {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const cover = variant === "cover";
  const outline = variant === "margin";
  const ink = cover ? "#d8ae78" : outline ? "#ba8b86" : "#a37864";
  const leafColor = cover ? "#98704f" : outline ? "#f8eee5" : "#9caa84";
  const petals = cover ? ["#a45163","#b86b76","#c58187","#d39596","#ca8790"] :
    ["#cc919a","#dca5aa","#e6b6b7","#ecc5bf","#e3b1b0"];
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.save();
  ctx.scale(canvas.width / 320,canvas.height / 270);
  ctx.strokeStyle=ink; ctx.lineCap="round"; ctx.lineJoin="round";
  function curve(x,y,a,b,c,d,e,f,width=1) {
    ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(a,b,c,d,e,f);ctx.lineWidth=width;ctx.stroke();
  }
  function leaf(x,y,angle,size) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size);
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(7,-11,24,-5);
    ctx.lineTo(32,0);ctx.quadraticCurveTo(15,11,0,0);
    ctx.fillStyle=leafColor;ctx.fill();ctx.lineWidth=.8;ctx.stroke();
    curve(0,0,10,-1,22,-1,31,0,.65);
    for(let v=7;v<24;v+=5) {
      curve(v,0,v+1,-2,v+2,-3,v+4,-4,.45);
      curve(v+1,0,v+2,1,v+2,3,v+4,4,.45);
    }
    ctx.restore();
  }
  function rose(x,y,size,angle) {
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(size,size*.9);
    for(let ring=0;ring<5;ring++) {
      const count=[7,6,5,4,3][ring],r=[27,22,16,11,6][ring];
      for(let j=0;j<count;j++) {
        ctx.save();ctx.rotate(j*2*Math.PI/count + ring*.84);
        const k=1+.09*Math.sin(j*17+ring);
        ctx.beginPath();ctx.moveTo(-r*.85,1);
        ctx.bezierCurveTo(-r*1.38,-r*.49,-r*.82,-r*1.24,-r*.45,-r*1.11);
        ctx.bezierCurveTo(-r*.1,-r*1.34,r*.08,-r*.93,r*.43,-r*1.04*k);
        ctx.bezierCurveTo(r*.95,-r*1.12,r*1.17,-r*.57,r*.88,-r*.12);
        ctx.bezierCurveTo(r*.36,-r*.78,-r*.45,-r*.45,-r*.85,1);
        ctx.closePath();ctx.fillStyle=outline ? "#f7ede5" : petals[ring];ctx.fill();ctx.lineWidth=.78;ctx.stroke();
        curve(-r*.8,-r*.51,-r*.63,-r*1.12,-r*.28,-r*.78,r*.13,-r*.93,.45);
        ctx.restore();
      }
    }
    ctx.beginPath();ctx.arc(0,0,1.8,0,Math.PI*2);ctx.fillStyle=ink;ctx.fill();ctx.restore();
  }
  function sprig(x,y,ang,len) {
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);
    curve(0,0,-3,-len*.28,1,-len*.76,0,-len,.9);
    for(let n=1;n<=6;n++) {
      const s=n%2===0?1:-1, yy=-len*n/7, xx=s*(12-n*.9);
      curve(0,yy,xx*.6,yy-2,xx,yy-7,xx,yy-11,.65);
      ctx.beginPath();ctx.ellipse(xx,yy-12,1.8,3,.35*s,0,Math.PI*2);
      ctx.fillStyle=cover?"#d3ae82":"#c49b89";ctx.fill();ctx.stroke();
    }
    ctx.restore();
  }
  curve(172,252,154,202,115,123,120,76,1.8);
  curve(164,251,176,212,217,156,225,100,1.5);
  curve(177,248,149,202,96,177,74,125,1.4);
  curve(158,250,186,203,180,135,174,110,1.8);
  curve(166,250,173,191,169,112,188,53,1.4);
  curve(162,250,145,214,142,190,135,158,1.5);
  sprig(148,173,-.78,98);sprig(188,186,.73,90);
  sprig(139,135,-.42,106);sprig(192,123,.40,98);
  [[115,122,-2.5,.86],[119,105,-1.92,.64],[136,174,-2.84,1.2],
   [151,198,-1.35,1],[153,199,-2.83,1],[190,178,-.23,1.2],
   [203,155,-.58,.95],[211,135,-1.9,.7],[178,111,-.68,.72],
   [102,166,-2.82,.96],[94,155,-1.67,.7],[125,185,2.84,.7],
   [163,214,-.48,.85],[187,190,-1.65,.66],[177,82,-1.96,.7],
   [171,145,-.27,.85],[134,142,-2.85,.75],[73,125,-2.1,.55]
  ].forEach(a=>leaf(...a));
  rose(118,78,.83,-.5);rose(181,51,.48,.6);rose(221,105,.62,.2);
  rose(169,121,1.02,.3);rose(120,156,.61,.45);
  curve(156,221,140,199,122,208,134,217,1.2);
  curve(134,217,141,224,153,222,161,222,1.2);
  curve(162,222,185,199,198,210,184,219,1.2);
  curve(184,219,177,222,168,222,161,222,1.2);
  curve(161,222,151,234,142,234,138,247,1);
  curve(161,222,173,227,174,235,189,231,1);
  ctx.restore();
}
document.querySelectorAll(".bouquet").forEach(canvas => drawBouquet(canvas));
drawBouquet(document.querySelector(".floral-margin canvas"),"margin");
