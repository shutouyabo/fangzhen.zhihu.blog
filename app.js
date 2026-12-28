/* 主页交互：分类筛选 + 本地点赞热度（纯静态，无需后端） */
(function () {
  "use strict";
  const filters = document.getElementById("filters");
  const projects = [...document.querySelectorAll(".project")];
  const categories = ["全部", "电子与编程", "车辆", "工具仪表", "科学", "旅游", "装备", "购物123"];

  // 生成分类按钮并筛选
  categories.forEach((name, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = name;
    btn.setAttribute("aria-pressed", String(i === 0));
    btn.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      projects.forEach(p => { p.hidden = i !== 0 && Number(p.dataset.group) !== i; });
    });
    filters.appendChild(btn);
  });

  // 点赞状态保存在浏览器本地
  const KEY = "fangzhen-home-likes-v1";
  const BASE_LIKES = {
    esp32: 7, dianzi: 4, neiranjiche: 5, arduino: 5, guangbuwan: 0,
    zhinengxiaoche: 4, stm32: 2, lvyou: 3, kexue: 0, wuli: 0,
    xdc: 0, plc: 0, gongju: 0, "3d": 0, cnc: 0, chechuang: 0, jixie: 0, diangong: 0
  };
  let mine = {};
  try { mine = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { mine = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mine)); } catch (e) {} }

  document.querySelectorAll(".card").forEach(card => {
    const id = card.dataset.id;
    const visits = Number(card.dataset.visits) || 0;
    const btn = card.parentElement.querySelector(".metrics button");
    const title = card.querySelector("strong").textContent;
    function sync() {
      const liked = !!mine[id];
      const likes = (BASE_LIKES[id] || 0) + (liked ? 1 : 0);
      const score = (visits + likes).toLocaleString("zh-CN");
      btn.textContent = (liked ? "♥ " : "♡ ") + score;
      btn.setAttribute("aria-pressed", String(liked));
      btn.title = (liked ? "取消点赞" : "点赞") + " · " + title + " · 访问 " + visits + " 次";
      btn.setAttribute("aria-label", btn.title + "，" + likes + " 次点赞，热度 " + score);
    }
    btn.addEventListener("click", () => { mine[id] = !mine[id]; save(); sync(); });
    sync();
  });
})();
