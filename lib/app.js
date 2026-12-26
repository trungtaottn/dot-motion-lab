/* Gallery wiring: catalog, routing, palette, copy */
const CATS=[
  {id:'c-text',t:'Chữ',d:'Chữ ghép từ chấm: morph, scramble, giải mã, stipple, sóng, glitch, rơi, đánh máy, LED, đồng hồ.'},
  {id:'c-bg',t:'Nền',d:'Nền động cho hero và section. Nhiều cái phản ứng với con trỏ.'},
  {id:'c-liquid',t:'Chất lỏng & kính',d:'Shader WebGL kiểu Apple: mesh gradient, liquid glass khúc xạ có tách màu, chrome, cực quang, mực loang, ánh nước, lava, lụa, plasma, màng ánh kim. Rê chuột để tương tác.'},
  {id:'c-flow',t:'Flow & hạt',d:'Dòng chảy theo trường vector, đường dòng, chòm sao, bầy hạt, sợi lụa, đường đồng mức.'},
  {id:'c-graphic',t:'Graphic',d:'Đồ hoạ hình học: Bauhaus, Truchet, op-art, spirograph, blob hữu cơ, lưới cao su, gooey.'},
  {id:'c-img',t:'Ảnh & gallery',d:'Ảnh chạy bằng chấm: hé lộ, hạt màu, so sánh, gallery chuyển cảnh, kính lúp, pixel theo cuộn. Ảnh mẫu được vẽ bằng code.'},
  {id:'c-ui',t:'Interface & dữ liệu',d:'Quả địa cầu chấm, biểu đồ, heatmap, waveform, đồng hồ đo, radar, viền chạy, preloader.'},
  {id:'c-3d',t:'3D & xúc giác',d:'Đám mây điểm 3D chiếu phối cảnh bằng canvas 2D, và bảng ghim nổi theo con trỏ.'},
  {id:'c-cursor',t:'Con trỏ & hover',d:'Con trỏ tuỳ biến, vệt theo chuột, lực hút và đẩy, nút halftone.'},
  {id:'c-loader',t:'Loading',d:'Dot field builder và 20 preset; mỗi card đổi được hướng (vào, ra, trái, phải, lên, xuống, chéo, xoay, xoắn ốc…), kiểu (sóng, đường quét, lấp đầy, qua lại, nhịp) và hình chấm.'},
  {id:'c-trans',t:'Chuyển trang',d:'Phủ chấm, đổi trang ở giữa, mở ra. Đổi hướng, hình chấm và easing ngay trên card. Click vào khung để chạy từ điểm chạm.'},
  {id:'c-scroll',t:'Cuộn trang',d:'Tiến độ lấy từ vị trí khung trên màn hình. Cuộn để xem.'},
  {id:'c-fb',t:'Phản hồi & trạng thái',d:'Thành công, lỗi, click burst, skeleton.'}
];
const E=[
  {c:'c-text',n:'Dot morph',f:fxMorph,a:[['DOT','TẾT','2027','GRID']]},
  {c:'c-text',n:'Dot scramble',f:fxScramble,a:[['LOUD','LUCKY','GOLDEN']]},
  {c:'c-text',n:'Cipher decode',d:'Ký tự nhảy loạn rồi chốt thành chấm.',f:fxCipher,a:[['SIGNAL','DECODE']]},
  {c:'c-text',n:'Stipple type',d:'Chữ chấm ngẫu nhiên, con trỏ rẽ ra, click để nổ.',f:fxStipple,a:['DOTS']},
  {c:'c-text',n:'Wave lettering',f:fxWaveText,a:['WAVE']},
  {c:'c-text',n:'Glitch text',d:'Hai lớp chấm lệch màu, thỉnh thoảng giật dải.',f:fxGlitchText,a:['GLITCH']},
  {c:'c-text',n:'Gravity letters',d:'Chữ rơi xuống đáy rồi tự lắp lại. Click để thả.',f:fxGravityText,a:['DROP']},
  {c:'c-text',n:'Typewriter',f:fxTypewriter,a:[['Xin chào','Hello','你好']]},
  {c:'c-text',n:'Halftone reveal',f:fxHalftoneText,a:['2027']},
  {c:'c-text',n:'LED marquee',f:fxLed,a:['Chuc mung nam moi · Dot Motion Lab']},
  {c:'c-text',n:'Dot clock',d:'Giờ thực, chỉ chấm thay đổi mới nhiễu.',f:fxScramble,a:['clock']},
  {c:'c-bg',k:'hero',n:'Halftone glitch resolve',d:'Nhịp của video gốc: glitch, phình, co mịn, giữ. "Đổi ảnh" để thử logo của bạn.',f:fxHalftoneGlitch,a:[]},
  {c:'c-bg',k:'wide',n:'Dot field nền',d:'Engine dot field phủ kín khung, dùng làm nền. Thử Kiểu = Lấp đầy, Hướng = Từ tâm ra, bật vệt mờ.',f:fxField,a:[{grid:0,src:'spiral',prof:'wave',shape:'circle',size:'both',color:'grad',speed:.6,trail:1}],ctl:['src','prof','shape','size','color','speed','trail']},
  {c:'c-bg',n:'Metaball halftone',f:fxMetaball,a:[]},
  {c:'c-bg',n:'Interference ripple',f:fxRipple,a:[]},
  {c:'c-bg',n:'Bayer dither',f:fxBayer,a:[]},
  {c:'c-bg',n:'Dither wave',f:fxDitherWave,a:[]},
  {c:'c-bg',n:'Halftone wave',f:fxHalftoneWave,a:[]},
  {c:'c-bg',n:'Halftone vortex',f:fxVortex,a:[]},
  {c:'c-bg',n:'Dot orbit',f:fxOrbit,a:[]},
  {c:'c-bg',n:'Noise field',f:fxNoise,a:[]},
  {c:'c-bg',n:'Contour dots',d:'Đường đồng mức của nhiễu, như bản đồ địa hình.',f:fxContour,a:[]},
  {c:'c-bg',n:'Sweep đảo màu',f:fxSweep,a:[]},
  {c:'c-bg',n:'Blinking dots',f:fxBlinkDots,a:[]},
  {c:'c-bg',n:'Blinking squares',f:fxBlinkSquares,a:[]},
  {c:'c-bg',n:'Cursor wave',d:'Rê chuột tạo sóng lan trên lưới.',f:fxCursorWave,a:[]},
  {c:'c-bg',n:'Dot shift',f:fxDotShift,a:[]},
  {c:'c-bg',n:'Dotted waves',f:fxDottedWaves,a:[]},
  {c:'c-bg',n:'Gooey blobs',f:fxGooey,a:[]},
  {c:'c-bg',n:'Grid rise',d:'Sàn chấm phối cảnh lao về phía người xem.',f:fxGridRise,a:[]},
  {c:'c-bg',n:'Hex field',f:fxHex,a:[]},
  {c:'c-bg',n:'Mosaic flip',f:fxMosaic,a:[]},
  {c:'c-bg',n:'Pixel rain',f:fxPixelRain,a:[]},
  {c:'c-bg',n:'Tech wall',f:fxTechWall,a:[]},
  {c:'c-bg',n:'Thinking dots',d:'Cụm 3×3 nhịp thở, hợp trạng thái AI đang nghĩ.',f:fxThinking,a:[]},
  {c:'c-bg',n:'Fading stars',f:fxStars,a:[]},
  {c:'c-bg',n:'Dot tunnel',f:fxTunnel,a:[]},
  ...[['mesh','Mesh gradient','Các khối màu trôi và hoà vào nhau như hình nền iOS; con trỏ là một khối.'],['glass','Liquid glass','Viên kính bo tròn khúc xạ nền, tách màu ở mép, viền sáng. Rê chuột để kéo kính.'],['chrome','Liquid chrome','Kim loại lỏng với dải phản chiếu và điểm sáng.'],['aurora','Aurora','Rèm cực quang nhiều lớp trên nền trời sao.'],['ink','Ink flow','Mực loang bằng domain warping nhiều tầng.'],['caustics','Caustics','Ánh sáng khúc xạ dưới đáy nước.'],['lava','Lava lamp','Khối sáp nóng chảy dính vào nhau, có viền sáng.'],['satin','Satin','Nếp lụa với ánh bóng chạy.'],['plasma','Plasma','Plasma cổ điển, mượt theo bảng màu.'],['iridescent','Iridescent','Màng ánh kim đổi sắc theo góc nhìn.']]
    .map(([k,n,d])=>({c:'c-liquid',n,d,f:fxShader,a:[k],gl:1})),
  {c:'c-flow',n:'Flow field',d:'Hạt trôi theo trường góc; con trỏ xoáy dòng chảy.',f:fxFlowField,a:[{}],nodot:1},
  {c:'c-flow',n:'Streamlines',d:'Đường dòng tĩnh, đầu sáng chạy dọc theo.',f:fxStreamlines,a:[],nodot:1},
  {c:'c-flow',n:'Constellation',d:'Mạng kết nối các điểm gần nhau, con trỏ là một đỉnh.',f:fxConstellation,a:[],nodot:1},
  {c:'c-flow',n:'Particle swarm',d:'Bầy hạt quay quanh con trỏ.',f:fxSwarm,a:[],nodot:1},
  {c:'c-flow',n:'Silk lines',d:'Sợi lụa sóng nhiều lớp; dòng gần con trỏ sáng lên.',f:fxSilkLines,a:[],nodot:1},
  {c:'c-flow',n:'Topographic',d:'Đường đồng mức chuyển động bằng marching squares.',f:fxTopo,a:[],nodot:1},
  {c:'c-graphic',n:'Bauhaus tiles',f:fxBauhaus,a:[],nodot:1},
  {c:'c-graphic',n:'Truchet',f:fxTruchet,a:[],nodot:1},
  {c:'c-graphic',n:'Op-art stripes',d:'Sọc phồng lên quanh con trỏ.',f:fxOpArt,a:[],nodot:1},
  {c:'c-graphic',n:'Spirograph',f:fxSpirograph,a:[],nodot:1},
  {c:'c-graphic',n:'Trail Bloom · Vệt nở hoa',d:'Dot + Flow + Graphic. Ba nét Spirograph để lại những dải chấm kết thành hoa xoáy. Hoa mờ dần rồi nở lại sau mỗi 8 giây.',f:fxTrailBloom,a:[],nodot:1},
  {c:'c-graphic',n:'Organic blobs',f:fxBlobs,a:[],nodot:1},
  {c:'c-graphic',n:'Rubber grid',d:'Lưới đàn hồi bị con trỏ đẩy.',f:fxRubberGrid,a:[],nodot:1},
  {c:'c-graphic',n:'Gooey liquid',d:'Blur + contrast cho khối lỏng dính, phủ gradient.',f:fxGooey2D,a:[],nodot:1},
  {c:'c-img',n:'Pixel reveal',d:'Ảnh chấm, vùng quanh con trỏ hiện ảnh gốc.',f:fxPixelReveal,a:[]},
  {c:'c-img',n:'Particle image',d:'Ảnh thành hạt màu, rẽ ra theo chuột, click để nổ.',f:fxDotImage,a:[]},
  {c:'c-img',n:'Comparison slider',d:'Halftone bên trái, ảnh gốc bên phải.',f:fxCompare,a:[]},
  {c:'c-img',n:'Dot gallery',d:'Chuyển ảnh bằng chấm lan từ tâm. Click để chuyển.',f:fxDotGallery,a:[]},
  {c:'c-img',n:'Loupe halftone',f:fxLoupe,a:[]},
  {c:'c-img',n:'Scroll pixelate',d:'Cuộn xuống để ảnh nét dần.',f:fxScrollPixelate,a:[]},
  {c:'c-ui',n:'Dotted globe',f:fxGlobe,a:[]},
  {c:'c-ui',n:'Dot bar chart',d:'Rê chuột lên cột để xem số.',f:fxDotChart,a:[]},
  {c:'c-ui',n:'Activity heatmap',f:fxHeatmap,a:[]},
  {c:'c-ui',n:'Waveform player',d:'Click để tua.',f:fxWaveform,a:[]},
  {c:'c-ui',n:'Instrument dial',f:fxDial,a:[]},
  {c:'c-ui',n:'Live sparkline',f:fxSparkline,a:[]},
  {c:'c-ui',n:'Radar',f:fxRadar,a:[]},
  {c:'c-ui',n:'Running dot border',f:fxDotBorder,a:['Pro']},
  {c:'c-ui',n:'Preloader',f:fxPreloader,a:[]},
  {c:'c-3d',n:'Point-cloud morph',d:'Cầu → hộp → xuyến.',f:fxCloudMorph,a:[]},
  {c:'c-3d',n:'Dot torus',d:'Rê chuột để xoay.',f:fxTorus,a:[]},
  {c:'c-3d',n:'Dot helix',f:fxHelix,a:[]},
  {c:'c-3d',n:'Pin screen',f:fxPinScreen,a:[]},
  {c:'c-cursor',n:'Dot ring cursor',f:fxDotCursor,a:[]},
  {c:'c-cursor',n:'Dither cursor',f:fxDitherCursor,a:[]},
  {c:'c-cursor',n:'Pixel magnet',f:fxMagnet,a:[]},
  {c:'c-cursor',n:'Stardust',f:fxStardust,a:[]},
  {c:'c-cursor',n:'Celebration cursor',d:'Chuột càng nhanh càng nhiều hạt.',f:fxCelebrate,a:[]},
  {c:'c-cursor',n:'Snake trail',f:fxSnakeTrail,a:[]},
  {c:'c-cursor',n:'Spotlight grid',f:fxSpotlight,a:[]},
  {c:'c-cursor',n:'Pixel trail',f:fxTrail,a:[]},
  {c:'c-cursor',n:'Spring grid',d:'Click để bắn sóng xung kích.',f:fxSpring,a:[]},
  {c:'c-cursor',n:'Halftone repel',f:fxImageRepel,a:[]},
  {c:'c-cursor',k:'btn',n:'Halftone button',f:fxHalftoneButton,a:[]},
  {c:'c-loader',k:'wide',n:'Dot field builder',d:'Một engine, hàng trăm biến thể: chọn hướng, kiểu, hình chấm, lưới, màu, nhịp và vệt mờ. Copy ra đúng cấu hình đang chọn.',f:fxField,a:[{grid:9,src:'out',prof:'wave',shape:'circle',size:'both',color:'head',speed:1,trail:0}],ctl:['src','prof','shape','grid','size','color','speed','trail']},
  ...[['Ripple ra',{src:'out'}],['Ripple vào',{src:'in'}],['Quét trái → phải',{src:'right',prof:'line'}],['Quét xuống',{src:'down',prof:'line'}],['Lấp đầy ngang',{src:'right',prof:'fill'}],['Lấp đầy từ dưới',{src:'up',prof:'fill',shape:'square'}],
      ['Lấp đầy từ tâm',{src:'out',prof:'fill'}],['Thu vào tâm',{src:'in',prof:'fill',shape:'diamond'}],['Radar',{src:'spin',prof:'line'}],['Xoắn ốc',{src:'spiral'}],['Rắn',{src:'snake',prof:'line'}],['Qua lại',{src:'right',prof:'ping',color:'grad'}],
      ['Sóng chéo',{src:'diag',color:'grad'}],['Nhịp từ tâm',{src:'out',prof:'pulse'}],['Lấp lánh',{src:'random'}],['Vòng lan',{src:'out',prof:'line',shape:'ring'}],['Dấu cộng',{src:'diag',prof:'fill',shape:'plus'}],['Chồng cột',{src:'up',prof:'stack',shape:'square',size:'fade'}],
      ['Nhiễu mềm',{src:'noise',trail:1}],['Vệt xoay',{src:'spin',prof:'line',trail:1,color:'grad'}]]
    .map(([n,o])=>({c:'c-loader',n,f:fxField,a:[Object.assign({grid:7,prof:'wave',shape:'circle',size:'both',color:'head',speed:1,trail:0},o)],ctl:['src','prof','shape']})),
  ...['equalizer','heartbeat','checker','cross','breathe'].map(p=>({c:'c-loader',n:'Matrix · '+p,f:fxMatrix,a:[p]})),
  ...[['typing','Typing'],['spinner','Spinner'],['orbit','Orbit'],['wave','Wave'],['pulse','Pulse'],['bar','Progress']].map(([k,n])=>({c:'c-loader',n,f:fxDotLoader,a:[k]})),
  ...[['Diagonal wipe',{src:'diag'}],['Ripple từ điểm chạm',{src:'click'}],['Pixel dissolve',{src:'random',shape:'square'}],['Bayer wipe',{src:'bayer',shape:'square'}],['Wipe từ trái',{src:'right',shape:'circle',ease:'inout'}],['Wipe từ dưới',{src:'up',shape:'square',ease:'back'}],
      ['Thu vào tâm',{src:'in',shape:'circle',ease:'elastic'}],['Xoắn ốc',{src:'spiral',shape:'diamond'}],['Glitch cut',{src:'glitch',shape:'square'}],['Blinds',{src:'blinds',shape:'square',ease:'linear'}],['Rắn',{src:'snake',shape:'circle'}],['Dấu cộng',{src:'out',shape:'plus',ease:'back'}]]
    .map(([n,o])=>({c:'c-trans',k:'trans',n,f:fxTransition,a:[Object.assign({shape:'circle',ease:'out'},o)],ctl:['tsrc','shape','ease']})),
  {c:'c-scroll',n:'Scroll fill',f:fxScrollReveal,a:[]},
  {c:'c-scroll',n:'Halftone divider',f:fxScrollDivider,a:[]},
  {c:'c-scroll',n:'Stat counter',f:fxScrollCounter,a:[]},
  {c:'c-fb',n:'Success check',d:'Click để chạy lại.',f:fxSuccess,a:[]},
  {c:'c-fb',n:'Error shake',f:fxErrorShake,a:[]},
  {c:'c-fb',n:'Click burst',f:fxClickBurst,a:[]},
  {c:'c-fb',n:'Dot skeleton',f:fxSkeleton,a:[]},
  {c:'c-flow',id:'hybrid-rosette',n:'Hybrid · Hoa chỉ',f:fxThreadBloom,a:[],
    d:'Spirograph × Silk lines × Dot. Một nhịp sáng chạy dọc sợi, kéo cánh hoa bung ra rồi khép lại.',
    fit:['Dấu hiệu thương hiệu, bìa nhạc, tâm poster','Nền sau chữ hoặc logo có nét mảnh']},
  {c:'c-text',id:'hybrid-relief',n:'Hybrid · Chữ địa hình',f:fxTypeRelief,a:['SÓNG'],
    d:'Dot morph × Pin screen × Silk lines. Từng hàng sợi nổi lên theo mặt chữ. Thử đổi từ trong tùy chọn.',
    fit:['Một từ ngắn trên bìa hoặc tiêu đề sự kiện','Câu dài, nhãn điều khiển; luôn giữ bản chữ thật cho trình đọc màn hình']},
  {c:'c-3d',id:'hybrid-mobius',n:'Hybrid · Dải Möbius',f:fxMobiusLoom,a:[],
    d:'Dot torus × Dải lụa 3D. Những hàng chấm dệt thành nan ở mặt trước rồi tách ra khi dải xoắn.',
    fit:['Minh họa vòng tuần hoàn, trang giới thiệu công nghệ','Biểu thị tiến độ thật hoặc nhiều vòng chạy cạnh nhau']},
  {c:'c-img',id:'hybrid-tide',n:'Hybrid · Bóng nước',f:fxPrintTide,a:[],
    d:'Particle image × Interference ripple. Cùng một cảnh in thành hạt trên bờ, vỡ thành vệt mực trên mặt nước.',
    fit:['Phong cảnh tương phản mạnh, bìa du lịch','Ảnh chứa chữ, chân dung hoặc sản phẩm cần đúng màu']},
  {c:'c-graphic',id:'mark-tilt-tunnel',n:'Một tham số · Hầm nghiêng',f:fxTiltTunnel,a:[],nodot:1,
    d:'Đa giác lồng nhau, tâm trượt khỏi giữa thành góc nhìn vào hầm. Đổi tilt, sides hoặc twist để ra hình khác.',
    fit:['Bìa, poster, màn mở đầu cần chiều sâu mà chỉ hai màu','Nền sau chữ, cỡ dưới 80px, người dễ chóng mặt']},
  {c:'c-graphic',id:'mark-phase-rings',n:'Một tham số · Vành pha',f:fxPhaseRings,a:[],nodot:1,
    d:'Mười lăm vành, bề dày mỗi vành là một sóng lệch pha với vành trước, mắt thấy khối cong. Đổi shift, lobes.',
    fit:['Dấu hiệu cho âm thanh, nước, năng lượng; ảnh bìa','Cỡ dưới 120px: vành mảnh sẽ mất']},
  {c:'c-graphic',id:'mark-iris-lines',n:'Một tham số · Mở vòng',f:fxIrisLines,a:[],nodot:1,
    d:'Một đường cong kín xoay đều quanh tâm, khép mở như khẩu độ. Đổi lean, lines, lobes.',
    fit:['Trang giới thiệu, bìa ấn phẩm, tâm poster cần nét mảnh','Nền đang có hoa văn; cỡ dưới 120px']},
  {c:'c-graphic',id:'mark-formula-dots',n:'Một tham số · Chấm công thức',f:fxFormulaDots,a:[],
    d:'Cỡ chấm là một nhịp sóng của khoảng cách. Đổi cách đo khoảng cách ra sáu dấu đối xứng; mark giữ yên một dấu.',
    fit:['Bộ ký hiệu cùng họ, ảnh đại diện, nhãn chuyên mục','Thay cho icon chức năng: người xem không đoán được nghĩa']},
  {c:'c-graphic',id:'blur-region',n:'Nhoè theo vùng',f:fxRegionBlur,a:[],nodot:1,
    d:'Một hình có phía sắc nét, phía tan thành hạt màu. Dải màu tự lấy từ bảng màu đang dùng.',
    fit:['Hero, bìa, ảnh mở đầu với một hình lớn','Chữ cần đọc đủ: phần nhoè sẽ mất chữ; nhiều khung cạnh nhau']},
  {c:'c-text',id:'blur-focus-in',n:'Kết nét',f:fxFocusIn,a:['NÉT'],nodot:1,
    d:'Vài đốm mềm có hạt co lại thành chữ sắc rồi đứng yên. Giảm chuyển động thì hiện thẳng bản nét.',
    fit:['Một từ ở màn mở đầu, kết quả vừa xử lý xong','Câu dài, nhãn điều khiển; luôn giữ bản chữ thật cho trình đọc màn hình']},
  {c:'c-text',id:'text-smear',n:'Kéo vệt chữ',f:fxTextSmear,a:['XONG'],nodot:1,
    d:'Từng hàng điểm ảnh của chữ bị kéo sang trái rồi tắt dần. Chữ sắc luôn nằm trên nên đọc được suốt.',
    fit:['Trạng thái vừa xong, tốc độ, tiêu đề thể thao hoặc giao hàng','Đoạn văn, nhiều dòng; luôn giữ bản chữ thật cho trình đọc màn hình']}
];
E.forEach(e=>{const g=e.f===fxShader?['lspeed']:e.k==='trans'||e.k==='btn'?[]:e.nodot?['ghost','lspeed']:['dshape','ghost','lspeed'];
  const tx=e.c==='c-text'&&e.a[0]!=='clock'&&(typeof e.a[0]==='string'||Array.isArray(e.a[0]))?['text']:[];e.ctl=[...tx,...(e.ctl||[]),...g.filter(x=>!(e.ctl||[]).includes(x))];if(!e.ctl.length)delete e.ctl});
const GMAP={'c-bg':'g-bg','c-liquid':'g-bg','c-flow':'g-bg','c-graphic':'g-bg','c-text':'g-text','c-scroll':'g-scroll','c-img':'g-img','c-ui':'g-data','c-3d':'g-3d','c-cursor':'g-cursor','c-loader':'g-load','c-fb':'g-fb','c-trans':'g-trans'};
const SMAP={'c-liquid':'liquid','c-flow':'flow','c-graphic':'graphic'};
E.forEach(e=>{e.g=e.k==='btn'?'g-card':GMAP[e.c];e.s=SMAP[e.c]||'dot'});
if(typeof UIC!=='undefined')UIC.forEach(u=>E.push({id:u.id,c:u.c,g:u.c,s:u.s,k:'dom',n:u.n,d:u.d,fit:u.fit,u}));
{const seen={},GT={'g-load':'loader','g-trans':'chuyển trang','g-data':'dữ liệu','g-bg':'nền','g-text':'chữ','g-cursor':'con trỏ'};E.forEach(e=>{if(seen[e.n])e.n=e.n+' · '+(GT[e.g]||e.g);seen[e.n]=1})}
const GCATS=[
  {id:'g-bg',t:'Nền & hero',d:'Nền cho hero và section: mềm (CSS), dot, chất lỏng (WebGL), flow, graphic. Bắt đầu từ nhóm Soft nếu muốn dễ chịu và nhẹ máy.'},
  {id:'g-text',t:'Chữ & tiêu đề',d:'Tiêu đề hiện dần, từ luân phiên, ánh chạy, highlight, số lăn, gõ chữ, và chữ ghép từ chấm.'},
  {id:'g-card',t:'Thẻ, nút & hover',d:'Spotlight, nghiêng 3D, viền sáng chạy, kính mờ, nút hút, thẻ mở rộng.'},
  {id:'g-mobile',t:'Mobile & cử chỉ',d:'Kéo để làm mới, vuốt để xoá, chồng thẻ, bottom sheet nhiều mức, tab bar nảy, FAB, carousel snap, large title, nhấn giữ, story, dynamic island, segmented. Dùng được bằng chạm.'},
  {id:'g-scroll',t:'Cuộn & kể chuyện',d:'Ảnh mở bằng clip-path, thẻ chồng, marquee, và các hiệu ứng theo tiến độ cuộn.'},
  {id:'g-load',t:'Loading',d:'Vòng tiến độ, shimmer, nút biến hình, chấm nảy, và bộ dot field có tuỳ chọn.'},
  {id:'g-fb',t:'Phản hồi & trạng thái',d:'Toast xếp chồng, checkbox vẽ dấu, huy hiệu nảy, thành công, lỗi.'},
  {id:'g-trans',t:'Chuyển trang',d:'Phủ chấm, đổi trang ở giữa, mở ra. Xem thêm chuyển cảnh chuẩn ở tab Motion.'},
  {id:'g-img',t:'Ảnh & gallery',d:'Hé lộ, hạt màu, so sánh, gallery, kính lúp, pixel theo cuộn.'},
  {id:'g-data',t:'Dữ liệu & interface',d:'Địa cầu, biểu đồ, heatmap, waveform, đồng hồ đo, radar, viền chạy, preloader.'},
  {id:'g-3d',t:'3D & xúc giác',d:'Đám mây điểm 3D và bảng ghim.'},
  {id:'g-cursor',t:'Con trỏ (desktop)',d:'Chỉ dùng trên desktop có chuột.'}];
const PALS=[
  {name:'Tết',c:['#C81E16','#FFB800','#FFF1C9'],txt:'#FFF1C9'},
  {name:'Newsprint',c:['#F2EFE6','#111111','#C81E16'],txt:'#111111'},
  {name:'Night',c:['#0E0F13','#5CE1E6','#F5F5F5'],txt:'#E8EAED'},
  {name:'Acid',c:['#1B1B1B','#D7FF3A','#FF4FD8'],txt:'#EDEDED'}
];
const OPTS={
  src:{l:'Hướng',v:[['out','Từ tâm ra'],['in','Vào tâm'],['right','Trái → phải'],['left','Phải → trái'],['down','Trên → dưới'],['up','Dưới → lên'],['diag','Chéo ↘'],['adiag','Chéo ↙'],['spin','Xoay'],['spiral','Xoắn ốc'],['snake','Rắn'],['random','Ngẫu nhiên'],['noise','Nhiễu']]},
  tsrc:{k:'src',l:'Hướng',v:[['diag','Chéo'],['click','Từ điểm chạm'],['out','Từ tâm ra'],['in','Vào tâm'],['right','Trái → phải'],['left','Phải → trái'],['down','Trên → dưới'],['up','Dưới → lên'],['random','Ngẫu nhiên'],['bayer','Bayer'],['spiral','Xoắn ốc'],['snake','Rắn'],['blinds','Rèm'],['glitch','Glitch']]},
  prof:{l:'Kiểu',v:[['wave','Sóng'],['line','Đường quét'],['fill','Lấp đầy'],['ping','Qua lại'],['pulse','Nhịp'],['stack','Chồng dần']]},
  shape:{l:'Hình',v:[['circle','Tròn'],['square','Vuông'],['diamond','Thoi'],['ring','Vòng'],['plus','Cộng']]},
  size:{l:'Biến thiên',v:[['both','Cỡ + sáng'],['scale','Kích thước'],['fade','Độ sáng']]},
  color:{l:'Màu',v:[['head','Đầu sáng'],['mono','Đơn sắc'],['grad','Gradient']]},
  grid:{l:'Lưới',v:[['5','5×5'],['7','7×7'],['9','9×9'],['13','13×13'],['0','Phủ kín']]},
  speed:{l:'Nhịp',v:[['0.5','Chậm'],['1','Vừa'],['1.8','Nhanh']]},
  trail:{l:'Vệt mờ',v:[['0','Tắt'],['1','Bật']]},
  dshape:{st:'shape',l:'Hình chấm',v:[['circle','Tròn'],['square','Vuông'],['diamond','Thoi'],['ring','Vòng'],['plus','Cộng']]},
  ghost:{st:'trail',l:'Vệt mờ',v:[['0','Tắt'],['0.45','Nhẹ'],['0.72','Dài']]},
  lspeed:{st:'lspeed',l:'Tốc độ',v:[['0.5','0.5×'],['1','1×'],['1.6','1.6×'],['2.4','2.4×']]},
  text:{text:1,l:'Chữ (phẩy để tách)'},
  ease:{l:'Easing',v:[['out','Ease out'],['inout','In-out'],['back','Nảy'],['elastic','Đàn hồi'],['linear','Tuyến tính']]}
};
function optsHTML(e,i){if(!e.ctl)return '';const o=e.a[0];return '<div class="opts">'+e.ctl.map(c=>{const S=OPTS[c],k=S.k||c;
    if(S.text)return '<label class="txt"><span>'+S.l+'</span><input data-txt="'+i+'" value="'+esc(Array.isArray(o)?o.join(', '):o)+'"></label>';
    if(S.st)return '<label><span>'+S.l+'</span><select data-sto="'+i+'" data-k="'+S.st+'">'+S.v.map(([v,l])=>'<option value="'+v+'"'+(v===({shape:'circle',trail:'0',lspeed:'1'})[S.st]?' selected':'')+'>'+l+'</option>').join('')+'</select></label>';
    return '<label><span>'+S.l+'</span><select data-opt="'+i+'" data-k="'+k+'">'+S.v.map(([v,l])=>'<option value="'+v+'"'+(String(o[k])===v?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'}).join('')+'</div>'}
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
let PAL=PALS[0].c;const inst=[],BYI={};

function figHTML(e,i,lazy=false){if(e.k==='dom')return '<div class="fig ust'+(e.u.m?' mob':'')+'" data-u="'+i+'">'+(lazy?'':e.u.html)+'</div>';const cv='<canvas data-i="'+i+'" aria-label="'+esc(e.n)+'"></canvas>';
  if(e.k==='trans')return '<div class="fig"><div class="pages" data-p="a"><div class="pg pa"><b>Trang chủ</b><i style="--w:70%"></i><i style="--w:50%"></i><div class="row"><i></i><i></i></div></div><div class="pg pb"><b>Dự án</b><i style="--w:60%"></i><i style="--w:80%"></i><div class="row"><i></i><i></i><i></i></div></div></div>'+cv+'</div>';
  if(e.k==='btn')return '<div class="fig btnfig"><button class="hbtn">'+cv+'<span>Bắt đầu ngay</span></button><span class="hint">Rê chuột hoặc chạm vào nút</span></div>';
  return '<div class="fig">'+cv+'</div>'}
function cardHTML(e){const i=E.indexOf(e);
  const fit=e.c!=='c-loader'&&typeof fitOf==='function'?fitOf(e):[];
  const advice=fit[0]?'<p class="fit"><b>Hợp:</b> '+esc(fit[0])+'<br><b>Tránh:</b> '+esc(fit[1])+'</p>':'';
  const badges=typeof metaBadges==='function'?metaBadges(e):'';
  const upload=e.k==='hero'?'<label class="hero-upload">Đổi ảnh<input id="upl" type="file" accept="image/*"></label>':'';
  const wide=e.k==='hero'||e.k==='wide';
  return '<article id="e-'+i+'" data-s="'+e.s+'" class="card'+(wide?' hero':'')+(e.k==='wide'?' wide':'')+'">'+
    figHTML(e,i,true)+'<div class="info"><h3>'+esc(e.n)+' <em class="stag s-'+e.s+'">'+e.s+'</em></h3>'+
    (e.d?'<p>'+esc(e.d)+'</p>':'')+
    '<details><summary>Chi tiết &amp; tùy chọn</summary>'+optsHTML(e,i)+advice+badges+'</details>'+
    '<div class="act"><button data-copy="'+i+'">Sao chép</button><button class="peek" data-peek>Xem mã</button>'+upload+'</div></div></article>'}

function mountEffect(fig){
  const cv=fig.querySelector('canvas[data-i]');
  if(!cv){
    const e=E[+fig.dataset.u];
    fig.innerHTML=e.u.html;
    try{e.u.run?.(fig)}catch(err){console.warn(e.n,err)}
    return;
  }
  const e=E[+cv.dataset.i],fx=e.f(...e.a),st=run(cv,fx,{pal:PAL}),o={e,fx,st};
  st.speed=+sp.value;
  inst.push(o);
  BYI[+cv.dataset.i]=o;
  if(e.k==='trans'){
    const pg=fig.querySelector('.pages');
    st.onSwap=()=>{pg.dataset.p=pg.dataset.p==='a'?'b':'a'};
  }
}
function buildEffects(){
  const ord=e=>e.f===fxHalftoneWave?-1:e.k==='hero'?1:e.s==='soft'?0:e.c==='c-loader'&&e.k!=='wide'?3:2;
  document.getElementById('comp').innerHTML=
    GCATS.map(c=>{const L=E.filter(e=>e.g===c.id).sort((a,b)=>ord(a)-ord(b));return '<section class="sec" id="'+c.id+'"><div class="sh"><h2>'+esc(c.t)+' <span class="gc">'+L.length+'</span></h2><p>'+esc(c.d)+'</p></div><div class="grid'+(c.id==='g-load'?' small':'')+'">'+L.map(cardHTML).join('')+'</div></section>'}).join('');
  const root=document.getElementById('comp');
  const mount=fig=>{
    if(!fig||fig.dataset.mounted)return;
    fig.dataset.mounted='1';
    observer.unobserve(fig);
    mountEffect(fig);
  };
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting)mount(entry.target);
  },{rootMargin:'480px 0px'});
  root.querySelectorAll('.card > .fig').forEach(fig=>observer.observe(fig));
  // Keyboard jumps can reach a control before the observer callback.
  root.addEventListener('focusin',ev=>mount(ev.target.closest('.card')?.querySelector(':scope > .fig')));
  document.getElementById('upl').addEventListener('change',ev=>{const f=ev.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const o=inst.find(x=>x.e.f===fxHalftoneGlitch);o.st.fx.setImage(o.st,im)};im.src=URL.createObjectURL(f)});
}
function buildStaticPreviews(root){
  root.querySelectorAll('canvas[data-fx]').forEach(cv=>{
    const f=window[cv.dataset.fx],a=JSON.parse(cv.dataset.a||'[]'),fx=f(...a),st=run(cv,fx,{pal:PAL});
    st.speed=+sp.value;
    inst.push({e:{f,a},fx,st});
  });
  root.querySelectorAll('[data-js]').forEach(el=>UIJS[el.dataset.js](el));
}

/* small behaviours used by Application UI; each is copied with its component */
const UIJS={
  tabs(root){const ind=root.querySelector('.tb-ind'),bs=[...root.querySelectorAll('button')];const set=b=>{bs.forEach(x=>x.setAttribute('aria-selected',x===b));ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)'};
    bs.forEach(b=>b.addEventListener('click',()=>set(b)));new ResizeObserver(()=>set(root.querySelector('[aria-selected=true]')||bs[0])).observe(root)},
  toggle(root){root.querySelectorAll('.tg').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-checked',b.getAttribute('aria-checked')!=='true')))},
  rating(root){const ds=[...root.querySelectorAll('button')],out=root.querySelector('output');ds.forEach((d,i)=>d.addEventListener('click',()=>{ds.forEach((x,j)=>x.classList.toggle('on',j<=i));out.textContent=(i+1)+'/5'}))},
  slider(root){const r=root.querySelector('input'),o=root.querySelector('output'),f=()=>{root.style.setProperty('--v',r.value+'%');o.textContent=r.value+'%'};r.addEventListener('input',f);f()},
  toasts(root){const box=root.querySelector('.ts-box');root.querySelectorAll('[data-t]').forEach(b=>b.addEventListener('click',()=>{const el=document.createElement('div');el.className='ts ts-'+b.dataset.t;
    el.innerHTML='<i></i><span></span><b></b>';el.querySelector('span').textContent=b.dataset.t==='ok'?'Đã lưu cấu hình dây chuyền':b.dataset.t==='warn'?'Máy CNC-07 sắp tới hạn bảo trì':'Mất kết nối PLC-02';box.prepend(el);setTimeout(()=>el.classList.add('out'),3200);setTimeout(()=>el.remove(),3600)}))},
  modal(root){const m=root.querySelector('.md');root.querySelector('.md-open').addEventListener('click',()=>{m.classList.add('on');m.querySelector('.md-x').focus()});m.querySelectorAll('.md-x').forEach(b=>b.addEventListener('click',()=>m.classList.remove('on')));
    m.addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('on')})},
  upload(root){const z=root.querySelector('.up-z'),inp=root.querySelector('input'),bar=root.querySelector('.up-bar'),lab=root.querySelector('.up-l');
    const go=name=>{lab.textContent='Đang tải '+name;bar.style.setProperty('--p','0');let p=0;const iv=setInterval(()=>{p=Math.min(100,p+4+Math.random()*9);bar.style.setProperty('--p',p);if(p>=100){clearInterval(iv);lab.textContent='Đã tải xong '+name}},120)};
    inp.addEventListener('change',()=>inp.files[0]&&go(inp.files[0].name));z.addEventListener('dragover',e=>{e.preventDefault();z.classList.add('ov')});z.addEventListener('dragleave',()=>z.classList.remove('ov'));
    z.addEventListener('drop',e=>{e.preventDefault();z.classList.remove('ov');const f=e.dataTransfer.files[0];if(f)go(f.name)});root.querySelector('.up-demo').addEventListener('click',()=>go('bao-cao-ca-3.xlsx'))},
  cmd(root){const inp=root.querySelector('input'),items=[...root.querySelectorAll('li')],ld=root.querySelector('.cm-load');let tm;
    inp.addEventListener('input',()=>{ld.hidden=false;clearTimeout(tm);tm=setTimeout(()=>{ld.hidden=true;const q=inp.value.toLowerCase();items.forEach(li=>li.hidden=!li.textContent.toLowerCase().includes(q))},420)})},
  stepper(root){const s=[...root.querySelectorAll('.sp-s')],nx=root.querySelector('.sp-next');let i=1;const set=()=>{s.forEach((x,j)=>{x.dataset.st=j<i?'done':j===i?'now':'todo'});root.style.setProperty('--sp',(i/(s.length-1)*100)+'%')};
    nx.addEventListener('click',()=>{i=(i+1)%s.length;set()});set()},
  pager(root){const ds=[...root.querySelectorAll('.pd button')],tr=root.querySelector('.pd-track');ds.forEach((d,i)=>d.addEventListener('click',()=>{ds.forEach(x=>x.setAttribute('aria-current',x===d));tr.style.transform='translateX('+(-i*100)+'%)'}))},
  chat(root){const f=root.querySelector('form'),inp=f.querySelector('input'),log=root.querySelector('.ch-log'),ty=root.querySelector('.ch-typing');
    f.addEventListener('submit',e=>{e.preventDefault();if(!inp.value.trim())return;const m=document.createElement('p');m.className='me';m.textContent=inp.value;log.insertBefore(m,ty);inp.value='';ty.hidden=false;log.scrollTop=log.scrollHeight;
      setTimeout(()=>{ty.hidden=true;const r=document.createElement('p');r.textContent='Đã ghi nhận. Mình sẽ kiểm tra dây chuyền 2 ngay.';log.insertBefore(r,ty);log.scrollTop=log.scrollHeight},1600)})},
  newsletter(root){const f=root.querySelector('form'),msg=root.querySelector('.nl-msg');f.addEventListener('submit',e=>{e.preventDefault();msg.textContent='Cảm ơn! Kiểm tra hộp thư để xác nhận.';root.classList.add('done')})},
  nav(root){root.querySelectorAll('.sb a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();root.querySelectorAll('.sb a').forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page')}))}
};

/* Gallery routes */
function route(){const h=(location.hash||'#components').slice(1),v=['components','guide','blocks','app-ui','ux','templates','diagrams','foundations','motion','video'].includes(h)?h:'components';
  document.querySelectorAll('.view').forEach(s=>s.hidden=s.id!==v);document.querySelectorAll('.lab-jumps a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false'));
}
function bindGalleryRoutes(){
  const scrollToSection=hash=>requestAnimationFrame(()=>{
    const section=document.getElementById(hash.slice(1));
    if(section.hidden||location.hash!==hash)return;
    const heading=document.querySelector('#view-title') || section.querySelector('h2');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    scrollTo(0,0);
  });
  const showSection=()=>{route();navSync()};
  addEventListener('popstate',()=>{if(history.state?.labJump)showSection()});
  addEventListener('hashchange',()=>{
    if(!history.state?.labJump){route();scrollTo(0,0)}
  });
  document.addEventListener('click',ev=>{
    const link=ev.target.closest('.lab-jumps a');
    if(!link||ev.defaultPrevented||ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    ev.preventDefault();
    if(location.hash!==link.hash){history.pushState({labJump:true},'',link.hash);showSection()}
    scrollToSection(link.hash);
  });
}
bindGalleryRoutes();

/* copy */
const toast=document.getElementById('toast');let tt;
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),1800)}
const HELP=[hash,clamp01,easeOut,easeIn,easeInOut].map(String).join('\n')+'\nconst BAYER='+JSON.stringify(BAYER)+';\nconst _mc={};\n'+'let CUR_SHAPE="circle";\n'+[mix,dimOf,circ,dotShape,flowAngle,hex3,textMask,textCells,makeScene,sampleGrid,rot3,draw3,scrollP,ghost,smooth,fieldU,fieldV,run].map(String).join('\n')+'\nconst EASE={out:easeOut,inout:easeInOut,linear:t=>t,back:'+EASE.back+',elastic:'+EASE.elastic+'};';
function fxCode(list){
  const functions=new Set();
  const add=f=>{for(const helper of f.uses||[])add(helper);functions.add(f)}; // f.uses: hàm phụ phải chép kèm
  for(const {f} of list){
    if(f===fxTrailBloom){functions.add(bloomDots);functions.add(fxSpirograph)}
    add(f);
  }
  return [...functions].map(String).join('\n\n');
}
function overlayCode(e,settings={}){
  const trans=e.k==='trans',call=e.f.name+'('+e.a.map(a=>JSON.stringify(a)).join(', ')+')';
  const readable=(bg,fg)=>contrastOf(bg,fg)>=4.5?fg:contrastOf(bg,'#ffffff')>=4.5?'#ffffff':'#000000';
  const markup=trans
    ? '<button type="button" class="demo"><b aria-live="polite">Trang chủ</b><canvas></canvas></button>'
    : '<button type="button" class="demo"><canvas></canvas><span>Bắt đầu ngay</span></button>';
  const css=trans
    ? '.demo{width:100%;height:400px;border:0;cursor:pointer;color:'+readable(PAL[0],PAL[1])+'}.demo.next{background:'+PAL[2]+';color:'+readable(PAL[2],'#1a1210')+'}'
    : '.demo{width:min(300px,100%);height:72px;border:3px solid currentColor;cursor:pointer}.demo span{position:relative;pointer-events:none}.demo:hover span{color:'+PAL[0]+'}';
  let use='const demo=document.querySelector(".demo");\nconst st=run(demo.querySelector("canvas"),'+call+',{pal:'+JSON.stringify(PAL)+'});';
  for(const [k,v] of Object.entries(settings))use+='\nst.'+k+'='+JSON.stringify(v)+';';
  if(trans){
    use+='\nst.onSwap=()=>{demo.querySelector("b").textContent=demo.classList.toggle("next")?"Dự án":"Trang chủ"};';
    use+='\ndemo.addEventListener("click",e=>{if(e.target===demo){st.ptr.x=st.w/2;st.ptr.y=st.h/2;st.fx.click(st)}});';
  }
  return '<style>.demo{position:relative;display:grid;place-items:center;background:'+PAL[0]+';color:'+PAL[1]+';font:800 20px system-ui,sans-serif}.demo canvas{position:absolute;inset:0;width:100%;height:100%}'+css+'</style>\n'+markup+'\n<script>\n'+HELP+'\n'+e.f+'\n'+use+'\n<\/script>\n';
}
function domCode(e){
  const {html,css='',run}=e.u,src=run?String(run):'';
  const helpers=/uLoop|uCol|uRng/.test(src);
  let styles=helpers||/\bu-(lb|st)\b/.test(html)?U3CSS+'\n':'';
  if(/\bu-again\b/.test(html))styles+='.stage .u-again{font:700 14px system-ui,sans-serif;min-height:38px;padding:0 14px;border:0;border-radius:8px;background:var(--dark);color:#fff;position:relative;z-index:2;cursor:pointer}\n';
  styles+=css;
  if(/\b(animation|transition)[-:]/.test(css)&&!css.includes('prefers-reduced-motion'))
    styles+='\n@media(prefers-reduced-motion:reduce){.stage *,.stage *::before,.stage *::after{animation:none!important;transition:none!important}}';
  const script=run?'<script>\n'+(helpers?[uCol,uLoop,uRng].map(String).join('\n')+'\n':'')+'('+src.replace(/^run/,'function')+')(document.querySelector(".stage"));\n<\/script>\n':'';
  return '<!-- '+e.n+' — Dot Motion Lab · '+e.s+' -->\n<style>:root{--bg:'+PAL[0]+';--ink:'+PAL[1]+';--acc:'+PAL[2]+';--paper:#fff;--dark:#1a1210}\n'+styles+'</style>\n<div class="stage" style="position:relative;height:360px;display:grid;place-items:center">'+html+'</div>\n'+script;
}
function copy(text,label){navigator.clipboard.writeText(text).then(()=>say('Đã copy '+label),()=>say('Trình duyệt chặn clipboard'))}
document.addEventListener('click',ev=>{
  const b=ev.target.closest('[data-copy]');
  if(b&&E[+b.dataset.copy].k==='dom'){const e=E[+b.dataset.copy];copy(domCode(e),e.n);return}
  if(b){const e=E[+b.dataset.copy],call=e.f.name+'('+e.a.map(a=>JSON.stringify(a)).join(', ')+')';
    let use='const st = run(document.querySelector("canvas"), '+call+', {pal:'+JSON.stringify(PAL)+'});';
    const so=(BYI[+b.dataset.copy]||{}).stv;
    if(e.k==='trans'||e.k==='btn'){copy(overlayCode(e,so),e.n);return}
    if(so)Object.entries(so).forEach(([k,v])=>{use+='\nst.'+k+' = '+JSON.stringify(v)+';'});
    let body=fxCode([e]);if(e.f===fxShader)body='const GLHEAD='+JSON.stringify(GLHEAD)+';\nconst SH={'+e.a[0]+':'+JSON.stringify(SH[e.a[0]])+'};\n'+body;
    copy('// '+e.n+' — Dot Motion Lab, canvas 2D, không thư viện. pal = [nền, mực, accent]\n\n'+HELP+'\n\n'+body+'\n\n// <canvas style="width:100%;height:400px"></canvas>\n'+use+'\n',e.n);return}
  const bb=ev.target.closest('[data-copyblk]');
  if(bb){const blk=bb.closest('.blk'),ax=typeof APPX!=='undefined'&&/^\d+$/.test(blk.dataset.pxi||'')?APPX[+blk.dataset.pxi]:null,pv=blk.querySelector('.pv').cloneNode(true);pv.querySelectorAll('canvas').forEach(c=>{c.removeAttribute('width');c.removeAttribute('height')});
    const fxs=[...blk.querySelectorAll('canvas[data-fx]')].map(c=>({f:window[c.dataset.fx]})),js=[...new Set([...blk.querySelectorAll('[data-js]')].map(x=>x.dataset.js))];
    let code='<!-- '+blk.dataset.name+' — Dot Motion Lab -->\n<style>:root{--bg:'+PAL[0]+';--ink:'+PAL[1]+';--acc:'+PAL[2]+';--txt:'+getComputedStyle(document.documentElement).getPropertyValue('--txt').trim()+';--paper:#fff;--dark:#1a1210}'+document.getElementById('kit').textContent+'</style>\n'+(ax?'<style>'+PXBASE+(ax.b||'')+ax.css+'</style>\n':'')+(ax?ax.html.trim():pv.innerHTML.trim())+'\n\n<script>\n';
    if(fxs.length)code+=HELP+'\n\n'+fxCode(fxs)+'\nconst PAL='+JSON.stringify(PAL)+';\ndocument.querySelectorAll("canvas[data-fx]").forEach(cv=>run(cv,window[cv.dataset.fx](...JSON.parse(cv.dataset.a||"[]")),{pal:PAL}));\n';
    js.forEach(k=>{const f=String(UIJS[k]),src=/^(function\b|async\b|\(|[\w$]+\s*=>)/.test(f)?f:'function '+f;code+='('+src+')(document.querySelector(\'[data-js="'+k+'"]\'));\n'});
    copy(code+'<\/script>\n',blk.dataset.name)}

});

/* Palette picker: built-in, imported and Vietnamese palettes. */
const ALLP=[...PALS.map(p=>({g:'Dot Motion Lab',n:p.name,c:p.c,txt:p.txt})),...(typeof EXTRA_PALS!=='undefined'?EXTRA_PALS:[])];
const preferredPalette=document.querySelector('[data-default-palette]')?.dataset.defaultPalette;
const defaultPalette=Math.max(0,ALLP.findIndex(p=>p.n===preferredPalette));

/* Shared with Foundations. The gallery loads before the Foundations script. */
function lum2(h){const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function contrastOf(a,b){const x=lum2(a),y=lum2(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function toHex(c){if(c[0]==='#')return c;const m=c.match(/\d+/g).map(Number);return '#'+m.slice(0,3).map(v=>v.toString(16).padStart(2,'0')).join('')}
function paletteText({c:[paper],txt}){
  if(contrastOf(paper,txt)>=4.5)return txt;
  return contrastOf(paper,'#ffffff')>contrastOf(paper,'#000000')?'#ffffff':'#000000';
}
function galleryTheme(p){
  const [paper,ink,accent]=p.c;
  const black='#000000',white='#ffffff';
  const text=paletteText(p);
  const dark=lum2(text)>lum2(paper);
  const strong=dark?white:black;
  const tint=(a,b,t)=>toHex(mix(a,b,t));
  const surface=tint(paper,strong,.06);
  const panel=contrastOf(surface,text)>=7?surface:tint(paper,dark?black:white,.15);
  // Keep the exact palette in demos; adjust only UI labels that would disappear.
  function readable(color){
    for(let step=0;step<=10;step++){
      const tone=tint(color,strong,step/10);
      if(contrastOf(tone,paper)>=4.5&&contrastOf(tone,panel)>=4.5)return tone;
    }
    return strong;
  }
  return {paper,panel,text,muted:readable(tint(paper,text,.72)),line:tint(paper,text,.25),
    red:readable(ink),deep:readable(accent),cream:paper,gold:panel,scheme:dark?'dark':'light'};
}

const GROUPS=['Tất cả',...new Set(ALLP.map(p=>p.g))];let curG='Tất cả';
const pk=document.getElementById('pk'),pkBtn=document.getElementById('pkBtn'),pkGrid=document.getElementById('pkGrid'),pkQ=document.getElementById('pkQ'),pkG=document.getElementById('pkG');
pkG.innerHTML=GROUPS.map(g=>'<button data-g="'+esc(g)+'" aria-pressed="'+(g===curG)+'">'+esc(g)+' <span>'+(g==='Tất cả'?ALLP.length:ALLP.filter(p=>p.g===g).length)+'</span></button>').join('');
function sw(c){return '<span class="sw">'+c.map(x=>'<i style="background:'+x+'"></i>').join('')+'</span>'}
function drawPk(){const q=pkQ.value.trim().toLowerCase();const L=ALLP.map((p,i)=>[p,i]).filter(([p])=>(curG==='Tất cả'||p.g===curG)&&(!q||(p.n+' '+p.g).toLowerCase().includes(q)));
  pkGrid.innerHTML=L.length?L.map(([p,i])=>'<button data-pi="'+i+'" aria-pressed="'+(p.c===PAL)+'" title="'+esc(p.g)+'" style="background:'+p.c[0]+';color:'+paletteText(p)+'">'+sw(p.c)+'<b>'+esc(p.n)+'</b></button>').join(''):'<p>Không có bảng màu khớp.</p>'}
function applyPal(i){const p=ALLP[i];if(!p)return;PAL=p.c;inst.forEach(o=>o.st.pal=p.c);const r=document.documentElement.style;
  r.setProperty('--bg',p.c[0]);r.setProperty('--ink',p.c[1]);r.setProperty('--acc',p.c[2]);r.setProperty('--txt',p.txt);
  const custom=i!==defaultPalette;
  const theme=galleryTheme(p);
  for(const [key,value] of Object.entries(theme))r.setProperty('--wb-'+key,custom?value:'');
  updateBrand(custom?theme:null);
  document.body.classList.toggle('custom-palette',custom);
  document.getElementById('pkReset').hidden=!custom;
  pkBtn.setAttribute('aria-label','Chọn bảng màu: '+p.n);
  if(typeof fdColor==='function')fdColor();pkBtn.innerHTML=sw(p.c)+'<span>'+esc(p.n)+'</span><small>'+esc(p.g)+'</small>';try{localStorage.setItem('dml-pal',i)}catch(e){}}
pkBtn.addEventListener('click',()=>{const open=pk.hidden;pk.hidden=!open;pkBtn.setAttribute('aria-expanded',open);if(open){drawPk();pkQ.focus()}});
pkQ.addEventListener('input',drawPk);
pkG.addEventListener('click',ev=>{const b=ev.target.closest('[data-g]');if(!b)return;curG=b.dataset.g;pkG.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawPk()});
pkGrid.addEventListener('click',ev=>{const b=ev.target.closest('[data-pi]');if(b){applyPal(+b.dataset.pi);closePalette();pkBtn.focus()}});
document.getElementById('pkRand').addEventListener('click',()=>applyPal(Math.floor(Math.random()*ALLP.length)));
document.getElementById('pkReset').addEventListener('click',()=>{applyPal(defaultPalette);closePalette();pkBtn.focus()});
function closePalette(){pk.hidden=true;pkBtn.setAttribute('aria-expanded','false')}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!pk.hidden){ev.preventDefault();closePalette();pkBtn.focus()}});
document.addEventListener('click',ev=>{if(!pk.hidden&&!ev.target.closest('#pk,#pkBtn'))closePalette()});
const sp=document.getElementById('speed'),so=document.getElementById('spdOut');
sp.addEventListener('input',()=>{inst.forEach(o=>o.st.speed=+sp.value);if(typeof MOSYS!=='undefined')MOSYS.speed(+sp.value);so.textContent=(+sp.value).toFixed(2)+'×'});

document.addEventListener('change',ev=>{
  const so=ev.target.closest('[data-sto]');if(so){const o=BYI[+so.dataset.sto];o.st[so.dataset.k]=so.dataset.k==='shape'?so.value:+so.value;(o.stv||(o.stv={}))[so.dataset.k]=o.st[so.dataset.k];return}
  const tx=ev.target.closest('[data-txt]');
  if(tx){
    const i=+tx.dataset.txt,e=E[i],o=BYI[i],v=tx.value.trim()||'DOT';
    if(Array.isArray(e.a[0])){
      const words=v.split(',').map(x=>x.trim()).filter(Boolean);
      e.a[0]=words.length?words:['DOT'];
    }else e.a[0]=v;
    const fx=e.f(...e.a);o.fx=fx;o.st.fx=fx;if(o.st.w)fx.init(o.st);return
  }
  const sel=ev.target.closest('[data-opt]');if(!sel)return;const i=+sel.dataset.opt,e=E[i],o=BYI[i];
  const v=sel.value;e.a[0][sel.dataset.k]=isNaN(+v)?v:+v;const fx=e.f(...e.a);o.fx=fx;o.st.fx=fx;if(o.st.w)fx.init(o.st)});
/* Giữ bản gốc trước khi các demo thay đổi DOM. */
const staticPreviews=new Map();
document.querySelectorAll('#blocks .blk[data-name], #app-ui .blk[data-name]').forEach(b=>{
  const pv=b.querySelector('.pv');
  if(pv)staticPreviews.set(b.dataset.name,pv.innerHTML.replace(/<canvas\b[^>]*>/g,t=>t.replace(/\s(width|height)="[^"]*"/g,'')));
});
{
  let i=defaultPalette;try{const saved=localStorage.getItem('dml-pal');if(saved!==null)i=+saved}catch(e){}
  applyPal(ALLP[i]?i:defaultPalette);
}
if(document.fonts)document.fonts.ready.then(()=>inst.forEach(o=>{if(o.st.w)o.st.fx.init(o.st)}));

/* link mẫu trong khung xem (href="#") không được nhảy trang lên đầu */
document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href="#"]');if(a)ev.preventDefault()});
