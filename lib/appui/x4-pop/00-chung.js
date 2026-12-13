/* Application UI · Tooltip, menu & hộp thoại thế hệ mới. Tự viết.
   Dùng thẳng tầng trên cùng của trình duyệt: popover (auto, hint, manual), dialog với closedby và requestClose,
   :open, @starting-style, định vị neo bằng CSS. Trình duyệt chưa có thì JS tự định vị, tự đóng khi bấm ra ngoài.
   Mọi mẫu: Esc đóng và trả focus về đúng nút đã mở; menu đi bằng mũi tên và gõ chữ cái đầu. */
const X4P=`.p4-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.p4-pop{inset:auto;margin:0;border:1px solid #e2d8d2;border-radius:12px;background:#fff;color:#1a1210;box-shadow:0 10px 30px rgb(26 18 16/.16);padding:6px;font:400 14px/1.4 system-ui,sans-serif;position:fixed;
opacity:1;transition:opacity .15s,translate .15s,overlay .15s allow-discrete,display .15s allow-discrete}@starting-style{.p4-pop{opacity:0;translate:0 4px}}
@supports not selector(:popover-open){.p4-pop:not(.p4-on){display:none}}.p4-pop:not(:popover-open):not(.p4-on){opacity:0}
.p4-mi{display:flex;align-items:center;gap:8px;width:100%;border:0;background:none;padding:8px 10px;border-radius:8px;font:inherit;color:inherit;text-align:start;cursor:pointer;white-space:nowrap}.p4-mi:hover,.p4-mi:focus-visible{background:#f4eeea;outline:none}.p4-mi:focus-visible{box-shadow:inset 0 0 0 2px #1a1210}
.p4-mi kbd{margin-inline-start:auto;font:600 11.5px/1 ui-monospace,monospace;color:#9a8a84}.p4-mi .ck{width:16px;text-align:center}.p4-mi.dg{color:#b3261e}.p4-hr{height:1px;background:#eee3dd;margin:4px 6px;border:0}
@media (prefers-reduced-motion:reduce){.p4-pop{transition:none}}`;
