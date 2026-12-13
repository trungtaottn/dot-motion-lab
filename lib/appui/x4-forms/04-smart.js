/* 4 ── Ô nhập tự định dạng */
(window.APPX3=window.APPX3||[]).push({g:'forms',n:'Ô nhập tự định dạng · tiền, số điện thoại, thẻ, ngày',d:'Gõ tới đâu định dạng tới đó mà con trỏ không nhảy về cuối: số tiền thêm dấu chấm hàng nghìn, số điện thoại tách 4-3-3, số thẻ tách nhóm 4 và nhận ra Visa, Mastercard, JCB, NAPAS, ngày tự thêm dấu gạch chéo. Lỗi nói đúng chỗ sai: "thiếu 2 chữ số", "số thẻ sai, kiểm tra lại các số đã gõ", "tháng chỉ từ 01 tới 12". Số thẻ kiểm bằng thuật toán Luhn ngay trên máy, không gửi đi đâu.',
 b:X4F,css:`.f4-sm{max-width:420px;margin:auto}.f4-sm-w{position:relative}.f4-sm-w .px-in{font-variant-numeric:tabular-nums;letter-spacing:.02em}.f4-sm-u{position:absolute;right:12px;top:50%;translate:0 -50%;color:#7a6a64;font-weight:700;pointer-events:none}
.f4-sm-br{position:absolute;right:8px;top:50%;translate:0 -50%;font:800 11px/1 Archivo,sans-serif;letter-spacing:.04em;padding:5px 7px;border-radius:6px;background:#1a1210;color:#fff;opacity:0;transition:opacity .2s}.f4-sm-br.on{opacity:1}
.f4-sm .f4-hint.f4-ok::before{content:"✓ "}`,
 html:`<form class="px-s f4-sm" data-js="x4_smart" novalidate>
<label class="f4-f"><span>Số tiền chuyển</span><span class="f4-sm-w"><input class="px-in" data-t="money" inputmode="numeric" autocomplete="off" aria-describedby="x4sm-h0" style="padding-right:34px"><span class="f4-sm-u" aria-hidden="true">đ</span></span><small class="f4-hint" id="x4sm-h0">Tối đa 500.000.000đ mỗi lần.</small></label>
<label class="f4-f"><span>Số điện thoại</span><input class="px-in" data-t="tel" type="tel" inputmode="tel" autocomplete="tel" aria-describedby="x4sm-h1"><small class="f4-hint" id="x4sm-h1">10 chữ số, bắt đầu bằng 0.</small></label>
<label class="f4-f"><span>Số thẻ</span><span class="f4-sm-w"><input class="px-in" data-t="card" inputmode="numeric" autocomplete="cc-number" aria-describedby="x4sm-h2" style="padding-right:96px"><span class="f4-sm-br" aria-hidden="true"></span></span><small class="f4-hint" id="x4sm-h2">16 chữ số in trên mặt thẻ.</small></label>
<label class="f4-f"><span>Ngày sinh</span><input class="px-in" data-t="date" inputmode="numeric" autocomplete="bday" placeholder="dd/mm/yyyy" aria-describedby="x4sm-h3"><small class="f4-hint" id="x4sm-h3">Ví dụ 07/03/1994.</small></label></form>`,
 js(r){
  const H={money:'Tối đa 500.000.000đ mỗi lần.',tel:'10 chữ số, bắt đầu bằng 0.',card:'16 chữ số in trên mặt thẻ.',date:'Ví dụ 07/03/1994.'};
  const fmt={money:d=>d.replace(/^0+(?=\d)/,'').slice(0,9).replace(/\B(?=(\d{3})+(?!\d))/g,'.'),tel:d=>{d=d.slice(0,10);return [d.slice(0,4),d.slice(4,7),d.slice(7)].filter(Boolean).join(' ')},card:d=>d.slice(0,19).replace(/(\d{4})(?=\d)/g,'$1 '),date:d=>{d=d.slice(0,8);return [d.slice(0,2),d.slice(2,4),d.slice(4)].filter(Boolean).join('/')}};
  const brand=d=>/^4/.test(d)?'VISA':/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(d)?'MASTERCARD':/^35(2[89]|[3-8]\d)/.test(d)?'JCB':/^9704/.test(d)?'NAPAS':'';
  const luhn=d=>{let s=0;for(let i=0;i<d.length;i++){let n=+d[d.length-1-i];if(i%2){n*=2;if(n>9)n-=9}s+=n}return s%10===0};
  const check={money:d=>!d?'':+d>500000000?'Vượt hạn mức 500.000.000đ.':+d<1000?'Tối thiểu 1.000đ.':'',
   tel:d=>!d?'':d[0]!=='0'?'Số điện thoại bắt đầu bằng 0.':d.length<10?'Còn thiếu '+(10-d.length)+' chữ số.':'',
   card:d=>!d?'':d.length<16?'Còn thiếu '+(16-d.length)+' chữ số.':!luhn(d)?'Số thẻ không đúng, kiểm tra lại các số đã gõ.':'',
   date:d=>{if(!d)return'';if(d.length<8)return'Nhập đủ ngày, tháng, năm (dd/mm/yyyy).';const D=+d.slice(0,2),M=+d.slice(2,4),Y=+d.slice(4);if(M<1||M>12)return'Tháng chỉ từ 01 tới 12.';const max=new Date(Y,M,0).getDate();if(D<1||D>max)return'Tháng '+M+'/'+Y+' chỉ có '+max+' ngày.';const now=new Date();if(Y<1900||new Date(Y,M-1,D)>now)return'Năm sinh không hợp lệ.';return''}};
  r.addEventListener('input',e=>{const el=e.target,t=el.dataset.t;if(!t)return;const pos=el.selectionStart==null?el.value.length:el.selectionStart,before=el.value.slice(0,pos).replace(/\D/g,'').length;
   const d=el.value.replace(/\D/g,''),v=fmt[t](d);el.value=v;let k=0,n=0;while(k<v.length&&n<before){if(/\d/.test(v[k]))n++;k++}try{el.setSelectionRange(k,k)}catch(_){}
   if(t==='card'){const b=r.querySelector('.f4-sm-br'),x=brand(d);b.textContent=x;b.classList.toggle('on',!!x)}
   if(el.getAttribute('aria-invalid')==='true')judge(el,true)});
  const judge=(el,quiet)=>{const t=el.dataset.t,d=el.value.replace(/\D/g,''),m=check[t](d),h=r.querySelector('#'+el.getAttribute('aria-describedby'));
   if(m){el.setAttribute('aria-invalid','true');h.textContent=m;h.className='f4-er'}else{el.removeAttribute('aria-invalid');h.className='f4-hint'+(d&&!quiet?' f4-ok':'');h.textContent=d?(t==='card'?'Số thẻ hợp lệ'+(brand(d)?' · '+brand(d):'')+'.':t==='money'?'Đã ghi '+el.value+'đ.':'Đúng định dạng.'):H[t]}};
  r.addEventListener('focusout',e=>{if(e.target.dataset.t)judge(e.target)});r.addEventListener('submit',e=>e.preventDefault())}
}

);
