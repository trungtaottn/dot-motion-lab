/* Application UI · Trình phát media tự viết. Không thư viện, không tệp media ngoài:
   âm thanh minh hoạ được tạo ngay trong trình duyệt (tệp WAV 8 kHz), hình là canvas vẽ theo thời gian phát.
   Bộ điều khiển chỉ dùng API chung của HTMLMediaElement, nên thay audio bằng video có src thật là chạy.
   Trạng thái phát vừa ghi vào data-st (mọi trình duyệt) vừa dùng được :playing / :paused (trình duyệt mới). */
const X4M=`.m4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.m4-ib{border:0;background:none;color:inherit;width:40px;height:40px;border-radius:10px;cursor:pointer;display:grid;place-items:center;font:700 15px/1 inherit;flex:none}.m4-ib:hover{background:rgb(255 255 255/.14)}.m4-ib[aria-pressed=true]{background:rgb(255 255 255/.22)}
.m4-ib svg{width:20px;height:20px;fill:currentColor}.m4-tm{font:600 12.5px/1 ui-monospace,monospace;font-variant-numeric:tabular-nums;white-space:nowrap}
.m4-rg{-webkit-appearance:none;appearance:none;background:transparent;height:24px;margin:0;cursor:pointer;width:100%}.m4-rg::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:var(--trk,rgb(255 255 255/.3))}.m4-rg::-moz-range-track{height:4px;border-radius:4px;background:var(--trk,rgb(255 255 255/.3))}
.m4-rg::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:currentColor;margin-top:-5px;border:0}.m4-rg::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:currentColor;border:0}
.m4-rg:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:6px}`;
