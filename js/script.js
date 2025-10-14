// 页面元素获取
const pages = document.querySelectorAll('.page'); // 所有页面
const nextBtns = document.querySelectorAll('.next-btn'); // 所有下一页按钮
const prevBtn = document.querySelector('.prev-btn'); // 上一页按钮
const siteItems = document.querySelectorAll('.site-list li'); // 目录项
let currentPageIndex = 0; // 当前页面索引（初始显示封面）

// 显示指定页面
function showPage(index) {
  // 隐藏所有页面，显示目标页面
  pages.forEach((page, i) => {
    page.classList.toggle('active', i === index);
  });
  currentPageIndex = index;
}

// 下一页功能（所有"下一页"按钮共用）
nextBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentPageIndex < pages.length - 1) {
      showPage(currentPageIndex + 1);
    }
  });
});

// 上一页功能
prevBtn.addEventListener('click', () => {
  if (currentPageIndex > 0) {
    showPage(currentPageIndex - 1);
  }
});
// 目录项点击跳转（更新索引对应关系）
siteItems.forEach(item => {
  item.addEventListener('click', () => {
    const targetPage = item.getAttribute('data-page');
    // 页面索引：封面(0)→目录(1)→敦煌(2)→兵马俑(3)→长城(4)→故宫(5)→布达拉宫(6)...（依次+1）
    let pageIndex;
    switch(targetPage) {
      case 'dunhuang': pageIndex = 2; break;
      case 'bingmayong': pageIndex = 3; break;
      case 'greatwall': pageIndex = 4; break;
      case 'forbidden': pageIndex = 5; break;
      case 'potala': pageIndex = 6; break;
      case 'huangshan': pageIndex = 7; break;
      case '西湖': pageIndex = 8; break; // 注意：data-page属性值与case一致
      case 'suzhou': pageIndex = 9; break;
      case 'shaolin': pageIndex = 10; break;
      case 'jiuzhaigou': pageIndex = 11; break;
    }
    showPage(pageIndex);
  });
});

// 时空滑块功能（左右拖动切换历史/现代图）
function initTimeSlider() {
  // 获取所有滑块容器（每个古迹页都有一个）
  const containers = document.querySelectorAll('.time-slider-container');
  
  containers.forEach(container => {
    const slider = container.querySelector('.slider');
    const modernImg = container.querySelector('.modern-img');
    
    // 拖动开始
    slider.addEventListener('mousedown', startDrag);
    slider.addEventListener('touchstart', startDrag, { passive: true });

    function startDrag(e) {
      e.preventDefault();
      // 监听拖动和结束事件
      document.addEventListener('mousemove', drag);
      document.addEventListener('touchmove', drag, { passive: true });
      document.addEventListener('mouseup', stopDrag);
      document.addEventListener('touchend', stopDrag);
    }

    function drag(e) {
      // 获取容器宽度和鼠标/触摸位置
      const containerWidth = container.offsetWidth;
      let clientX;
      
      // 区分鼠标和触摸事件
      if (e.type.includes('mouse')) {
        clientX = e.clientX;
      } else {
        clientX = e.touches[0].clientX;
      }

      // 计算滑块位置占容器的比例（0-100%）
      const rect = container.getBoundingClientRect();
      let position = ((clientX - rect.left) / containerWidth) * 100;
      position = Math.max(0, Math.min(100, position)); // 限制在0-100%之间

      // 更新滑块按钮位置和现代图片显示范围
      slider.style.setProperty('--slider-position', `${position}%`);
      modernImg.style.clipPath = `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`;
    }

    function stopDrag() {
      // 移除事件监听
      document.removeEventListener('mousemove', drag);
      document.removeEventListener('touchmove', drag);
    }
  });
}

// 绘制游客量图表
function drawCharts() {
  const canvases = document.querySelectorAll('.visitor-chart');
  
  canvases.forEach((canvas, index) => {
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = 180;

    // 不同古迹的游客量数据（按页面顺序：敦煌→兵马俑→长城→故宫→布达拉宫→黄山→西湖→苏州→少林→九寨沟）
    const allData = [
      // 0. 敦煌莫高窟
      [
        { year: '2019', value: 16.5 },
        { year: '2020', value: 3.34 },
        { year: '2021', value: 6.07 },
        { year: '2022', value: 3.77 },
        { year: '2023', value: 16.14 }
      ],
      // 1. 西安兵马俑
      [
        { year: '2019', value: 6.83 },
        { year: '2020', value: 7.58 },
        { year: '2021', value: 8.35 },
        { year: '2022', value: 100 },
        { year: '2023', value: 116 }
      ],
      // 2. 万里长城
      [
        { year: '2020', value: 125},
        { year: '2021', value: 156 },
        { year: '2022', value: 96.4 },
        { year: '2023', value: 103.9 },
        { year: '2024', value: 127},
      ],
      // 3. 北京故宫
      [
        { year: '2020', value: 42.2 },
        { year: '2021', value: 156 },
        { year: '2022', value: 95 },
        { year: '2023', value: 95 },
        { year: '2024', value: 176 },
      ],
      // 4. 布达拉宫
      [
        { year: '2020', value: 15},
        { year: '2021', value: 3 },
        { year: '2022', value: 8 },
        { year: '2023', value: 12 },
        { year: '2024', value: 29 }
      ],
      // 5. 黄山
      [
        { year: '2020', value: 35},
        { year: '2021', value: 30 },
        { year: '2022', value: 30 },
        { year: '2023', value: 30 },
        { year: '2024', value: 35 }
      ],
      // 6. 杭州西湖
      [
        { year: '2020', value: 280 },
        { year: '2021', value: 300},
        { year: '2022', value: 310 },
        { year: '2023', value: 350 },
        { year: '2024', value: 1800 }
      ],
      // 7. 苏州园林
      [
        { year: '2020', value: 120 },
        { year: '2021', value: 100 },
        { year: '2022', value: 70 },
        { year: '2023', value: 90 },
        { year: '2024', value: 125}
      ],
      // 8. 少林寺
      [
        { year: '2020', value: 20},
        { year: '2021', value: 5},
        { year: '2022', value: 10 },
        { year: '2023', value: 22 },
        { year: '2024', value: 52 }
      ],
      // 9. 九寨沟
      [
        { year: '2020', value: 50 },
        { year: '2021', value: 45 },
        { year: '2022', value: 30 },
        { year: '2023', value: 40 },
        { year: '2024', value: 45 }
      ]
    ];
    
    const data = allData[index] || allData[0]; // 如果索引超出范围，默认使用第一个数据

    // 绘制坐标轴
    const padding = 30; // 边距
    const xStart = padding + 40; // 为Y轴标签留空间
    const yStart = canvas.height - padding - 20; // 为底部文字留空间
    const xEnd = canvas.width - padding;
    const yEnd = padding;

    // X轴
    ctx.beginPath();
    ctx.moveTo(xStart, yStart);
    ctx.lineTo(xEnd, yStart);
    ctx.strokeStyle = '#5d4037';
    ctx.stroke();

    // Y轴
    ctx.beginPath();
    ctx.moveTo(xStart, yStart);
    ctx.lineTo(xStart, yEnd);
    ctx.stroke();

    // 绘制Y轴标签
    const maxValue = 200; // 根据新数据调整最大值
    const yLabels = [0, 50, 100, 150, 200];
    
    yLabels.forEach((value, i) => {
      const y = yStart - (yStart - yEnd) * i / (yLabels.length - 1);
      
      // 绘制Y轴标签
      ctx.fillStyle = '#5d4037';
      ctx.font = '12px Noto Serif SC';
      ctx.textAlign = 'right';
      ctx.fillText(value.toString(), xStart - 10, y + 4);
    });

    // 绘制柱状图
    const barWidth = 30;
    const totalWidth = xEnd - xStart;
    const gap = (totalWidth - barWidth * data.length) / (data.length + 1); // 间距

    data.forEach((item, i) => {
      // 计算X坐标
      const x = xStart + gap + (gap + barWidth) * i;
      // 计算高度（最大值映射到y轴高度的80%）
      const maxValue = 200; // 根据新数据调整最大值
      const barHeight = (item.value / maxValue) * (yStart - yEnd - 20);
      const y = yStart - barHeight;

      // 绘制柱子（古典金色）
      ctx.fillStyle = '#d4af37';
      ctx.fillRect(x, y, barWidth, barHeight);

      // 绘制年份
      ctx.fillStyle = '#5d4037';
      ctx.font = '12px Noto Serif SC';
      ctx.textAlign = 'center';
      ctx.fillText(item.year, x + barWidth / 2, yStart + 20);

      // 绘制数值
      ctx.fillText(item.value, x + barWidth / 2, y - 10);
    });

    // 绘制"数据仅供参考"说明
    ctx.fillStyle = '#8d6e63';
    ctx.font = 'italic 10px Noto Serif SC';
    ctx.textAlign = 'center';
    ctx.fillText('※ 数据仅供参考', canvas.width / 2, canvas.height -170);
  });
}


// 初始化页面
window.addEventListener('load', () => {
  initTimeSlider(); // 初始化滑块
  drawCharts(); // 绘制图表
});