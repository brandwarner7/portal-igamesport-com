// public/site-helper.js
(function() {
  'use strict';

  // 配置
  const CONFIG = {
    siteUrl: 'https://portal-igamesport.com',
    keywords: ['爱游戏体育', '体育赛事', '竞技'],
    hints: [
      '点击任意卡片可查看详情',
      '使用关键词标签快速筛选',
      '每日更新热门推荐'
    ]
  };

  // 存储状态
  let activeKeyword = null;
  let cardData = [];

  // 生成卡片数据（模拟）
  function generateCards() {
    const base = [
      { title: 'NBA 季后赛', tag: '爱游戏体育', desc: '精彩对决，全程直播' },
      { title: '英超联赛', tag: '爱游戏体育', desc: '豪门碰撞，激情解说' },
      { title: '电竞锦标赛', tag: '爱游戏体育', desc: '顶尖选手，巅峰对决' }
    ];
    // 复制并添加随机标识（仅做演示）
    return base.map((item, idx) => ({
      ...item,
      id: 'card_' + idx + '_' + Date.now()
    }));
  }

  // 渲染关键词徽章
  function renderKeywords(container) {
    const wrapper = document.createElement('div');
    wrapper.className = 'keyword-badges';
    CONFIG.keywords.forEach(kw => {
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = kw;
      badge.dataset.keyword = kw;
      badge.addEventListener('click', function() {
        const kw = this.dataset.keyword;
        if (activeKeyword === kw) {
          activeKeyword = null;
        } else {
          activeKeyword = kw;
        }
        filterCards();
      });
      wrapper.appendChild(badge);
    });
    container.appendChild(wrapper);
  }

  // 渲染提示卡片
  function renderCards(container) {
    const grid = document.createElement('div');
    grid.className = 'card-grid';
    cardData = generateCards();
    cardData.forEach(item => {
      const card = document.createElement('div');
      card.className = 'info-card';
      card.dataset.tag = item.tag;
      card.innerHTML = `<h3>${item.title}</h3><p>${item.desc}</p><span class="tag-label">${item.tag}</span>`;
      grid.appendChild(card);
    });
    container.appendChild(grid);
  }

  // 根据关键词过滤卡片
  function filterCards() {
    const cards = document.querySelectorAll('.info-card');
    const badges = document.querySelectorAll('.badge');
    badges.forEach(b => {
      if (b.dataset.keyword === activeKeyword) {
        b.classList.add('active');
      } else {
        b.classList.remove('active');
      }
    });
    cards.forEach(card => {
      if (!activeKeyword || card.dataset.tag === activeKeyword) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // 渲染访问说明
  function renderAccessInfo(container) {
    const info = document.createElement('div');
    info.className = 'access-info';
    const title = document.createElement('p');
    title.innerHTML = `访问 <a href="${CONFIG.siteUrl}" target="_blank" rel="noopener">${CONFIG.siteUrl}</a> 获取更多内容`;
    info.appendChild(title);
    const list = document.createElement('ul');
    CONFIG.hints.forEach(hint => {
      const li = document.createElement('li');
      li.textContent = hint;
      list.appendChild(li);
    });
    info.appendChild(list);
    container.appendChild(info);
  }

  // 添加基础样式
  function addStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .keyword-badges { margin: 10px 0; }
      .badge {
        display: inline-block;
        padding: 4px 12px;
        margin: 4px;
        background: #e0e7ff;
        border-radius: 12px;
        cursor: pointer;
        font-size: 0.9em;
        border: 1px solid transparent;
      }
      .badge.active {
        background: #4f46e5;
        color: #fff;
        border-color: #3730a3;
      }
      .card-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin: 16px 0;
      }
      .info-card {
        border: 1px solid #d1d5db;
        border-radius: 8px;
        padding: 12px 16px;
        width: 200px;
        background: #f9fafb;
        box-shadow: 0 1px 3px rgba(0,0,0,0.1);
      }
      .info-card h3 { margin: 0 0 6px; font-size: 1.1em; }
      .info-card p { margin: 0 0 8px; color: #4b5563; }
      .info-card .tag-label {
        font-size: 0.75em;
        background: #dbeafe;
        padding: 2px 8px;
        border-radius: 10px;
      }
      .access-info {
        margin-top: 16px;
        padding: 10px;
        background: #f3f4f6;
        border-left: 4px solid #3b82f6;
      }
      .access-info a { color: #2563eb; text-decoration: none; }
      .access-info ul { margin: 8px 0 0; padding-left: 20px; }
    `;
    document.head.appendChild(style);
  }

  // 主初始化
  function init() {
    const root = document.getElementById('site-helper-root');
    if (!root) {
      console.warn('未找到 #site-helper-root 容器');
      return;
    }
    addStyles();
    renderKeywords(root);
    renderCards(root);
    renderAccessInfo(root);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();