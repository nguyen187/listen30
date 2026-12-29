// Feedback button for dotEnglish 30 (home, Listen 30, Talk Shop).
// Submissions go to Netlify Forms (form "feedback", declared in /index.html); Netlify stores them and emails the owner.
// On GitHub Pages the same form is posted to the Netlify site.
// Bottom-left: Netlify puts its "Powered by Netlify" badge in the bottom-right corner.
(function () {
  const NETLIFY = "https://dotenglish-30.netlify.app/";
  const onNetlify = /netlify\.app$/.test(location.hostname);
  const app = /\/speak\//.test(location.pathname) ? "Talk Shop" : /\/listen\//.test(location.pathname) ? "Listen 30" : "Trang chủ";
  const css = `
#fb-btn{position:fixed;left:16px;bottom:max(16px,env(safe-area-inset-bottom));z-index:9998;border:0;border-radius:999px;padding:10px 16px;
  font:600 14px system-ui,-apple-system,"Segoe UI",sans-serif;background:#ff5a1f;color:#1a0d06;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}
#fb-btn:focus-visible{outline:3px solid #1a0d06;outline-offset:2px}
#fb-dlg{border:0;border-radius:14px;padding:0;width:min(440px,calc(100vw - 32px));background:#fff;color:#1a0d06;box-shadow:0 10px 40px rgba(0,0,0,.35)}
#fb-dlg::backdrop{background:rgba(0,0,0,.45)}
#fb-dlg form{display:flex;flex-direction:column;gap:12px;padding:20px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
#fb-dlg h2{margin:0;font-size:19px}
#fb-dlg p{margin:0;color:#6b5f57;font-size:13px}
#fb-dlg label{font-weight:600;font-size:13px;display:flex;flex-direction:column;gap:4px}
#fb-dlg select,#fb-dlg textarea,#fb-dlg input{font:inherit;padding:8px 10px;border:1px solid #d9d0c8;border-radius:8px;background:#fff;color:inherit;width:100%;box-sizing:border-box}
#fb-dlg textarea{min-height:110px;resize:vertical}
#fb-dlg .row{display:flex;gap:8px;justify-content:flex-end}
#fb-dlg button{font:600 14px system-ui,sans-serif;padding:9px 16px;border-radius:8px;border:1px solid #d9d0c8;background:#fff;color:inherit;cursor:pointer}
#fb-dlg button[type=submit]{background:#ff5a1f;border-color:#ff5a1f;color:#1a0d06}
#fb-dlg .msg{font-size:14px}
@media (prefers-color-scheme: dark){
  #fb-dlg{background:#1f1611;color:#f4ece6}
  #fb-dlg p{color:#b3a59b}
  #fb-dlg select,#fb-dlg textarea,#fb-dlg input,#fb-dlg button{background:#140c08;border-color:#3a2c23;color:#f4ece6}
}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  const btn = document.createElement("button"); btn.id = "fb-btn"; btn.type = "button"; btn.textContent = "Góp ý";
  btn.setAttribute("aria-label", "Gửi góp ý hoặc báo lỗi");
  const dlg = document.createElement("dialog"); dlg.id = "fb-dlg";
  dlg.innerHTML = `<form method="dialog">
    <h2>Góp ý cho dotEnglish 30</h2>
    <p>Báo lỗi, đề xuất tính năng hay bài học bạn muốn có. Người làm web đọc hết từng góp ý.</p>
    <label>Loại<select name="type"><option>Báo lỗi</option><option selected>Góp ý, đề xuất</option><option>Nội dung bài học</option><option>Khác</option></select></label>
    <label>Nội dung<textarea name="message" required maxlength="3000" placeholder="Ví dụ: ở Talk Shop, bấm ghi âm trên điện thoại thì…"></textarea></label>
    <label>Email để nhận phản hồi (không bắt buộc)<input type="email" name="contact" autocomplete="email" maxlength="200"></label>
    <input type="text" name="bot-field" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
    <div class="msg" aria-live="polite"></div>
    <div class="row"><button type="button" value="cancel" data-fb="close">Đóng</button><button type="submit">Gửi góp ý</button></div>
  </form>`;
  const add = () => { document.body.appendChild(btn); document.body.appendChild(dlg); };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
  const form = dlg.querySelector("form"), msg = dlg.querySelector(".msg"), send = dlg.querySelector('[type=submit]');
  btn.onclick = () => { msg.textContent = ""; send.disabled = false; if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); dlg.querySelector("textarea").focus(); };
  dlg.querySelector('[data-fb="close"]').onclick = () => dlg.close ? dlg.close() : dlg.removeAttribute("open");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const text = form.message.value.trim(); if (!text) { form.message.focus(); return; }
    const data = new URLSearchParams({
      "form-name": "feedback", type: form.type.value, message: text, contact: form.contact.value.trim(), "bot-field": form["bot-field"].value,
      app, page: location.href.slice(0, 300), browser: navigator.userAgent.slice(0, 300), size: innerWidth + "x" + innerHeight
    });
    send.disabled = true; msg.textContent = "Đang gửi…";
    try {
      const url = onNetlify ? "/" : NETLIFY;
      const res = await fetch(url, onNetlify
        ? { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: data.toString() }
        : { method: "POST", mode: "no-cors", body: data });
      if (onNetlify && !res.ok) throw new Error(res.status);
      form.message.value = ""; msg.textContent = "Đã gửi. Cảm ơn bạn!";
      setTimeout(() => { if (dlg.open) dlg.close(); }, 1600);
    } catch (err) {
      send.disabled = false; msg.textContent = "Chưa gửi được (mất mạng?). Thử lại sau nhé.";
    }
  });
})();
