/* Khung tư liệu: năm cách đặt tên, nhãn và đường kẻ quanh một hình, biến một hiệu ứng rời thành tờ in có đầu đuôi.
   Chữ là chữ thật (đọc và chọn được); chỉ hình ở giữa vẽ bằng canvas. */
UIC.push({
  id:'archive-frame',c:'g-bg',s:'graphic',n:'Khung tư liệu',
  d:'Năm cách đặt tên, nhãn và đường kẻ quanh một hình: hộp, mở, giữa, đứng, chồng. Đổi hình trong run để bọc hiệu ứng khác.',
  fit:['Poster, bìa case study, thẻ sự kiện, trang giới thiệu bộ sưu tập','Tên dài quá ba từ, nội dung phải đọc nhanh, nhiều khung cạnh nhau'],
  html:`<div class="afr-page" data-layout="box">
<div class="afr-sheet">
<p class="afr-a">Kho tư liệu</p><p class="afr-b">Số 07</p>
<div class="afr-art"><canvas aria-hidden="true"></canvas></div>
<p class="afr-title">Vành nước</p>
<p class="afr-c">Bản in thử</p><p class="afr-d">Xuân 2027</p>
</div>
<label class="afr-pick">Khung <select><option value="box">Hộp</option><option value="open">Mở</option><option value="center">Giữa</option><option value="side">Đứng</option><option value="stack">Chồng</option></select></label>
</div>`,
  css:`.afr-page{position:absolute;inset:0;container-type:size;background:var(--bg);color:var(--ink);font:500 11px/1.3 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.afr-page *{box-sizing:border-box}.afr-page p{margin:0}
.afr-sheet{--line:max(1px,.3cqmin);position:absolute;inset:clamp(12px,5cqmin,40px);bottom:52px;display:grid;column-gap:16px;font-size:clamp(10px,3cqmin,16px);text-transform:uppercase}
.afr-title{font:700 clamp(24px,11cqmin,72px)/1.12 Archivo,system-ui,sans-serif;letter-spacing:-.035em;text-transform:none;text-wrap:balance}
.afr-sheet>:is(.afr-a,.afr-b,.afr-c,.afr-d){color:var(--acc)}
.afr-art{position:relative;min-width:0;min-height:0;grid-area:art}.afr-art canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.afr-a{grid-area:a}.afr-b{grid-area:b;text-align:right}.afr-c{grid-area:c}.afr-d{grid-area:d}.afr-title{grid-area:title}
[data-layout=box] .afr-sheet{grid-template:"a b" auto "art art" minmax(0,1fr) "title c" auto "title d" auto/minmax(0,1fr) auto;border:var(--line) solid var(--ink)}
[data-layout=box] :is(.afr-a,.afr-b){padding:.7em 1em;border-bottom:var(--line) solid var(--ink)}[data-layout=box] .afr-sheet{column-gap:0}
[data-layout=box] .afr-art{margin:8px}[data-layout=box] .afr-title{padding:.2em .4em;border-top:var(--line) solid var(--ink)}
[data-layout=box] :is(.afr-c,.afr-d){text-align:right;padding:0 1em}[data-layout=box] .afr-c{padding-top:.7em;border-top:var(--line) solid var(--ink)}[data-layout=box] .afr-d{align-self:end;padding-bottom:.7em}
[data-layout=open] .afr-sheet{grid-template:"a b" auto "art art" minmax(0,1fr) "title c" auto "d d" auto/minmax(0,1fr) auto;row-gap:8px}
[data-layout=open] .afr-c{align-self:end;padding-bottom:.6em}[data-layout=open] .afr-d{padding-top:.7em;border-top:var(--line) solid var(--ink)}
[data-layout=center] .afr-sheet{grid-template:"a b" auto "art art" minmax(0,1fr) "title title" auto "c d" auto/1fr 1fr;row-gap:8px}
[data-layout=center] :is(.afr-a,.afr-c){text-align:right}[data-layout=center] :is(.afr-b,.afr-d){text-align:left}[data-layout=center] .afr-title{text-align:center}
[data-layout=side] .afr-sheet{grid-template:"a a b" auto "art art title" minmax(0,1fr) "c c d" auto/1fr 1fr auto;gap:8px 0}
[data-layout=side] .afr-d{text-align:right}[data-layout=side] .afr-art{border-block:var(--line) solid var(--ink)}
[data-layout=side] .afr-title{writing-mode:vertical-rl;rotate:180deg;display:grid;align-content:center;text-align:center;font-size:clamp(20px,9cqmin,60px);border:solid;border-width:var(--line) var(--line) var(--line) 0;white-space:nowrap}
[data-layout=stack] .afr-sheet{grid-template:"a b" auto "art art" minmax(0,1fr) "c d" auto/1fr 1fr;row-gap:8px}
[data-layout=stack] :is(.afr-a,.afr-b){padding-bottom:.7em;border-bottom:var(--line) solid var(--ink)}[data-layout=stack] .afr-sheet{column-gap:0}[data-layout=stack] .afr-d{text-align:right}
[data-layout=stack] .afr-title{grid-area:art;align-self:end;justify-self:start;z-index:1;background:var(--bg);padding:.1em .3em 0 0;font-size:clamp(28px,16cqmin,104px)}
.afr-pick{color:var(--acc);position:absolute;left:clamp(12px,5cqmin,40px);bottom:8px;display:flex;align-items:center;gap:8px;font:500 13px/1.4 system-ui,sans-serif}
.afr-pick select{font:inherit;min-height:36px;padding:0 10px;color:inherit;background:var(--bg);border:1px solid;border-radius:0}.afr-pick select:focus-visible{outline:2px solid var(--acc);outline-offset:2px}`,
  run(stage){
    const page=stage.querySelector('.afr-page'),pick=page.querySelector('select');
    pick.onchange=()=>{page.dataset.layout=pick.value};
    // Hình trong khung. Thay hàm vẽ này, hoặc gọi run(canvas, fxPhaseRings(), {pal}) để bọc một hiệu ứng canvas khác.
    uLoop(page.querySelector('.afr-art'),(c,S)=>{
      const {w,h,t,col}=S,R=Math.min(w,h)*.48,rows=13,tau=2*Math.PI;
      c.clearRect(0,0,w,h);c.fillStyle=col.ink;
      for(let i=0;i<rows;i++){
        // Từng lát của một khối tròn, lệch ngang như mặt nước.
        const v=(i+.5)/rows*2-1,half=Math.sqrt(1-v*v)*R,shift=Math.sin(t*tau/8+i*.55)*R*.16*(.35+.65*(v+1)/2);
        const thick=R/rows*(1.75-.95*(v+1)/2);
        c.beginPath();c.roundRect(w/2-half+shift,h/2+v*R-thick/2,half*2,thick,thick/2);c.fill();
      }
    });
  }
});
