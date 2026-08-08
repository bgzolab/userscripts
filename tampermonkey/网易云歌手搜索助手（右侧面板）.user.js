// ==UserScript==
// @name         网易云歌手搜索助手（右侧面板）
// @match        https://music.163.com/*
// @grant        none
// ==/UserScript==

(function () {
  // ---------- UI ----------
    if (document.getElementById('netease-artist-panel')) {
        return;
    }

    const panel = document.createElement('div');
    panel.id = 'netease-artist-panel';
    panel.style.cssText = `
    position: fixed;
    top: 80px;
    right: 10px;
    width: 260px;
    background: #fff;
    border: 1px solid #ddd;
    padding: 10px;
    z-index: 99999;
    font-size: 12px;
    box-shadow: 0 2px 8px rgba(0,0,0,.15);
  `;

  panel.innerHTML = `
    <div style="font-weight:bold;margin-bottom:6px;">
      网易云歌手搜索
    </div>
    <textarea id="artistInput"
      placeholder="一行一个歌手名"
      style="width:100%;height:120px;"></textarea>

    <div style="margin-top:8px;">
      <label>每次打开：</label>
      <input id="batchSize" type="number" value="5"
        style="width:60px;" />
      <span>个</span>
    </div>

    <button id="openBtn"
      style="margin-top:8px;width:100%;">
      打开搜索页
    </button>
  `;

  document.body.appendChild(panel);

  // ---------- Logic ----------
  document.getElementById('openBtn').onclick = () => {
    const raw = document.getElementById('artistInput').value;
    const batchSize = parseInt(
      document.getElementById('batchSize').value,
      10
    ) || 5;

    const names = raw
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);

    if (!names.length) {
      alert('你至少得给我一个歌手名');
      return;
    }

    const urls = names.map(name =>
      `https://music.163.com/#/search/m/?type=100&s=${encodeURIComponent(name)}`
    );

    urls.slice(0, batchSize).forEach(url => {
      window.open(url, '_blank');
    });

    // 打开过的从文本框里移除，方便下一批
    document.getElementById('artistInput').value =
      names.slice(batchSize).join('\n');
  };
})();