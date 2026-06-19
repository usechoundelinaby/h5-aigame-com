// public/site-helper.js

(function () {
  'use strict';

  // 配置数据
  const CONFIG = {
    siteUrl: 'https://h5-aigame.com',
    keyword: '爱游戏',
    badgeColors: ['#3498db', '#e67e22', '#2ecc71', '#9b59b6', '#f1c40f']
  };

  // 提示卡片队列
  const tipCards = [
    { icon: '💡', title: '新手上路', text: '首次访问请先浏览帮助页面，了解基础操作。' },
    { icon: '🎮', title: '热门推荐', text: `查看 "${CONFIG.keyword}" 分类下的最新游戏列表。` },
    { icon: '🔒', title: '账号安全', text: '请勿在第三方网站输入账户密码，谨防钓鱼。' }
  ];

  // 关键词标签列表
  const tagList = [
    CONFIG.keyword,
    'HTML5游戏',
    '休闲益智',
    '多人对战',
    '每日签到'
  ];

  // 辅助函数：创建 DOM 元素
  function createElement(tag, className, innerHTML) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (innerHTML) el.innerHTML = innerHTML;
    return el;
  }

  // 生成提示卡片
  function buildTipCards() {
    const container = createElement('div', 'site-helper-cards');
    tipCards.forEach(card => {
      const cardEl = createElement('div', 'helper-card');
      cardEl.innerHTML = `
        <span class="card-icon">${card.icon}</span>
        <div class="card-body">
          <h4>${card.title}</h4>
          <p>${card.text}</p>
        </div>
      `;
      container.appendChild(cardEl);
    });
    return container;
  }

  // 生成关键词徽章
  function buildBadges() {
    const container = createElement('div', 'keyword-badges');
    tagList.forEach((tag, index) => {
      const badge = createElement('span', 'badge-item', tag);
      const colorIndex = index % CONFIG.badgeColors.length;
      badge.style.backgroundColor = CONFIG.badgeColors[colorIndex];
      container.appendChild(badge);
    });
    return container;
  }

  // 生成访问说明
  function buildAccessNote() {
    const note = createElement('div', 'access-note');
    note.innerHTML = `
      <p>🎯 欢迎访问 <a href="${CONFIG.siteUrl}" target="_blank" rel="noopener noreferrer">${CONFIG.siteUrl}</a></p>
      <p>📌 请使用现代浏览器（Chrome / Edge / Firefox）获得最佳体验。</p>
      <p>🔑 关键词：<strong>${CONFIG.keyword}</strong> 相关内容持续更新中。</p>
    `;
    return note;
  }

  // 主渲染函数
  function renderHelperUI() {
    // 创建根容器
    const root = createElement('div', 'site-helper-root');

    // 添加标题
    const title = createElement('h3', 'helper-title', '🛠️ 站点助手');
    root.appendChild(title);

    // 添加访问说明
    root.appendChild(buildAccessNote());

    // 添加关键词徽章
    root.appendChild(buildBadges());

    // 添加提示卡片
    root.appendChild(buildTipCards());

    // 插入到页面 body 末尾
    document.body.appendChild(root);
  }

  // 注入必要样式
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .site-helper-root {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        max-width: 420px;
        margin: 20px auto;
        padding: 16px;
        background: #ffffff;
        border: 1px solid #e0e0e0;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.06);
        color: #333;
        line-height: 1.6;
      }
      .helper-title {
        margin: 0 0 12px 0;
        font-size: 1.2rem;
        border-bottom: 2px solid #f0f0f0;
        padding-bottom: 8px;
      }
      .access-note p {
        margin: 6px 0;
        font-size: 0.95rem;
      }
      .access-note a {
        color: #1a73e8;
        text-decoration: none;
        font-weight: 500;
      }
      .access-note a:hover {
        text-decoration: underline;
      }
      .keyword-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 12px 0;
      }
      .badge-item {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 20px;
        color: #fff;
        font-size: 0.8rem;
        font-weight: 600;
        letter-spacing: 0.3px;
      }
      .site-helper-cards {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 8px;
      }
      .helper-card {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px;
        background: #f9fafb;
        border-radius: 8px;
        border-left: 4px solid #3498db;
      }
      .card-icon {
        font-size: 1.6rem;
        line-height: 1;
      }
      .card-body {
        flex: 1;
      }
      .card-body h4 {
        margin: 0 0 4px 0;
        font-size: 1rem;
        color: #222;
      }
      .card-body p {
        margin: 0;
        font-size: 0.9rem;
        color: #555;
      }
    `;
    document.head.appendChild(style);
  }

  // 初始化（确保 DOM 已加载）
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectStyles();
      renderHelperUI();
    });
  } else {
    injectStyles();
    renderHelperUI();
  }
})();