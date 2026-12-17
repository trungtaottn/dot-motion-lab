/* Decision metadata for every effect: what it is for, where it runs well, what it costs. Used by cards, the guide and the agent export. */
const PURPOSES={
 'hero-bg':'Nền hero / section','hero-title':'Tiêu đề hero','number':'Số liệu, KPI','cta':'Nút & CTA','card-hover':'Thẻ & hover','mobile-gesture':'Cử chỉ mobile',
 'story':'Kể chuyện khi cuộn','loading':'Loading','feedback':'Phản hồi / trạng thái','page-trans':'Chuyển trang','gallery':'Ảnh & gallery','dashboard':'Dashboard, dữ liệu',
 'showpiece':'Điểm nhấn trình diễn','ai':'AI / đang xử lý','empty':'Empty state, 404'};
const GPURP={'g-bg':['hero-bg'],'g-text':['hero-title'],'g-card':['card-hover','cta'],'g-mobile':['mobile-gesture'],'g-scroll':['story'],'g-load':['loading'],'g-fb':['feedback'],'g-trans':['page-trans'],'g-img':['gallery'],'g-data':['dashboard'],'g-3d':['showpiece'],'g-cursor':['showpiece']};
const MOOD={soft:'dễ chịu, hiện đại',dot:'kỹ thuật, in ấn, retro',liquid:'cao cấp, kiểu Apple',flow:'hữu cơ, mềm mại',graphic:'táo bạo, poster',
  glass:'trong mờ, phân lớp',clay:'mềm, nổi khối',metal:'cơ khí, chính xác',grain:'mộc, giấy in',neon:'tương phản, phát sáng',holo:'ánh sắc, đổi góc'};
const NAMEPURP=[[/number|ticker|counter|đếm/i,'number'],[/typing|thinking|cipher|scramble|orb|bouncing/i,'ai'],[/404|glitch text/i,'empty'],[/sparkline|chart|heatmap|gauge|dial|radar|waveform/i,'dashboard'],[/button|nút|magnetic/i,'cta'],[/skeleton|shimmer/i,'loading']];
function metaOf(e){
  const rs=e.u&&e.u.run?String(e.u.run):'',cv=/uLoop|getContext/.test(rs),svgf=e.u&&/feDisplacementMap|backdrop-filter/.test(e.u.html+e.u.css);const eng=e.k==='dom'?(cv?'canvas':rs?'css+js':'css'):(typeof fxShader!=='undefined'&&e.f===fxShader)?'webgl':'canvas';
  const full=e.g==='g-bg'||e.g==='g-3d'||e.k==='hero'||e.k==='wide';
  const cost=eng==='webgl'?'cao':svgf?'vừa':eng.startsWith('css')?'thấp':e.k==='dom'?(['g-bg','g-img','g-cursor','g-data'].includes(e.g)?'vừa':'thấp'):(e.s==='flow'||e.g==='g-3d'||(full&&e.g==='g-bg'))?'vừa':'thấp';
  const input=e.g==='g-cursor'?'chuột (desktop)':e.g==='g-mobile'?'chạm, vuốt':e.g==='g-scroll'?'cuộn':e.k==='btn'||e.g==='g-card'?'hover / chạm':e.k==='trans'?'điều hướng':'tự chạy';
  const pf=[];const desk=e.g==='g-cursor';
  if(['g-bg','g-text','g-scroll','g-img','g-card','g-trans','g-3d','g-cursor'].includes(e.g))pf.push('landing');
  if(['g-load','g-fb','g-data','g-card','g-trans','g-text','g-mobile'].includes(e.g)&&!desk)pf.push('webapp');
  if(!desk&&cost!=='cao'&&(e.g==='g-mobile'||e.s==='soft'||['g-load','g-fb','g-trans','g-text'].includes(e.g)))pf.push('mobile');
  const purp=[...(GPURP[e.g]||[])];NAMEPURP.forEach(([re,p])=>{if(re.test(e.n)&&!purp.includes(p))purp.push(p)});
  const touch=e.g==='g-cursor'?'không (cần chuột)':e.k==='btn'||e.g==='g-card'?'có, chạm thay hover':'có';
  const reduced=eng.startsWith('css')?'tắt animation, giữ trạng thái cuối':'engine vẽ một khung tĩnh';
  return {engine:eng,cost,input:e.u?.input||input,platforms:pf,purposes:purp,mood:MOOD[e.s]||'',touch,reduced}}
function metaBadges(e){const m=metaOf(e);return '<p class="mb"><span class="mb-'+m.engine.replace('+','')+'">'+m.engine+'</span><span class="mbc-'+(m.cost==='cao'?'h':m.cost==='vừa'?'m':'l')+'">tốn máy: '+m.cost+'</span>'+m.platforms.map(p=>'<span>'+p+'</span>').join('')+(m.touch.startsWith('không')?'<span class="mbc-h">chỉ desktop</span>':'')+'</p>'}
