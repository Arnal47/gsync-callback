"use strict";
(() => {
  const q = new URLSearchParams(location.search);
  history.replaceState(null, "", location.pathname);
  if (window.top !== window.self) return;
  const state = q.get("state");
  const code = q.get("code");
  if (!code || q.has("error") || q.getAll("code").length !== 1 ||
      q.getAll("state").length !== 1 || !/^[A-Za-z0-9_-]{22}~[A-Za-z0-9_-]+$/.test(state || "")) return;
  const b = state.split("~")[1].replace(/-/g, "+").replace(/_/g, "/");
  const vault = new TextDecoder("utf-8", {fatal:true}).decode(
    Uint8Array.from(atob(b), c => c.charCodeAt(0)));
  if (!vault || /[\x00-\x1f]/.test(vault)) return;
  const back = document.getElementById("back");
  back.href = "obsidian://gsync-auth?vault=" + encodeURIComponent(vault)
    + "&code=" + encodeURIComponent(code) + "&state=" + encodeURIComponent(state);
  back.hidden = false;
  document.getElementById("status").textContent = "请点击下方链接，在发起授权的设备上完成连接。";
})();