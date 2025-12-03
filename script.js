document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('interaction-layer');
    
    let chapter7Timers = [];

    // 标签数据：位置(百分比)，大小(rem)，内容
    // 调整坐标以分布在图1.svg上（主要集中在中间区域）
    const clues = [
        { id: 1, index: '壹', text: '輕便', x: 33, y: 21, scale: 1.2 },
        { id: 2, index: '贰', text: '掃灰', x: 43, y: 7, scale: 0.9 },
        { id: 3, index: '叁', text: '敲打', x: 100, y: 14, scale: 1.4 },
        { id: 4, index: '肆', text: '蓬鬆', x: 95, y: 47, scale: 1.1 },
        { id: 5, index: '伍', text: '掉毛', x: 13, y: 58, scale: 1.3 },
        { id: 6, index: '陆', text: '清淨', x: 93, y: 70, scale: 1.6 },
        { id: 7, index: '柒', text: '撣黴運', x: 50, y: 85, scale: 1.5 }
    ];

    // 全局点击监听：关闭所有打开的章节
    document.addEventListener('click', (e) => {
        // 定义哪些元素被视为“背景”，点击它们应该关闭章节
        const isBackground = 
            e.target === document.body ||
            e.target.id === 'immersive-container' ||
            e.target.id === 'interaction-layer' ||
            e.target.id === 'narrative-sidebar' || // 显式匹配第一章ID
            e.target.id === 'chapter-2' ||         // 显式匹配第二章ID
            e.target.id === 'chapter-3' ||         // 显式匹配第三章ID
            e.target.id === 'chapter-4' ||         // 显式匹配第四章ID
            e.target.id === 'chapter-5' ||         // 显式匹配第五章ID
            e.target.id === 'chapter-6' ||         // 显式匹配第六章ID
            e.target.id === 'chapter-7' ||         // 显式匹配第七章ID
            e.target.classList.contains('chapter-layer') ||
            e.target.classList.contains('chapter-2-content') ||
            e.target.classList.contains('story-section') ||
            e.target.classList.contains('left-section') ||
            e.target.classList.contains('center-section') ||
            e.target.classList.contains('right-section') ||
            e.target.classList.contains('objects-container') ||
            e.target.classList.contains('story-text') ||
            e.target.classList.contains('goods-list') ||
            e.target.classList.contains('goods-item') ||
            // 第三章容器
            e.target.classList.contains('chaos-container') ||
            e.target.classList.contains('story-text-chaos') ||
            e.target.classList.contains('chaos-images') ||
            e.target.classList.contains('door-scene') ||
            // 第四章容器
            e.target.classList.contains('chapter-content-wrapper') ||
            e.target.classList.contains('story-text-side') ||
            e.target.classList.contains('collage-container') ||
            // 第五章容器
            e.target.classList.contains('chapter-5-layout') ||
            e.target.classList.contains('top-scene') ||
            e.target.classList.contains('middle-scene') ||
            e.target.classList.contains('bottom-scene') ||
            e.target.classList.contains('text-block') ||
            // 第六章容器
            e.target.classList.contains('chapter-6-layout') ||
            e.target.classList.contains('text-side') ||
            e.target.classList.contains('center-image-container') ||
            // 第七章容器
            e.target.classList.contains('chapter-7-container') ||
            e.target.classList.contains('sequence-images') ||
            e.target.classList.contains('final-stage-wrapper');

        if (isBackground) {
            closeAllChapters();
        }
    });  

    // 图7交互：点击老头触发对话
    const oldManTrigger = document.getElementById('old-man-trigger');
    console.log('Old Man Trigger element:', oldManTrigger); // Debug Log

    if (oldManTrigger) {
        oldManTrigger.addEventListener('click', (e) => {
            console.log('Container clicked!'); // Debug Log
            e.stopPropagation();
            const dialogue = document.getElementById('final-dialogue');
            if (dialogue) dialogue.classList.add('visible');
        });
        
        // 双重保险
        const triggerImg = oldManTrigger.querySelector('.trigger-img');
        if (triggerImg) {
            triggerImg.addEventListener('click', (e) => {
                e.stopPropagation();
                const dialogue = document.getElementById('final-dialogue');
                if (dialogue) dialogue.classList.add('visible');
            });
        }
    }

    // 恶婆婆交互（第二章）
    const evilMotherTrigger = document.getElementById('evil-mother-trigger');
    if (evilMotherTrigger) {
        evilMotherTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            const details = document.getElementById('chapter-2-details');
            if (details) details.classList.add('visible');
        });
    }

    // 第五章：全屏触发器点击
    const chapter5Trigger = document.getElementById('chapter-5-trigger');
    if (chapter5Trigger) {
        chapter5Trigger.addEventListener('click', (e) => {
            console.log('Chapter 5 Trigger Clicked');
            e.stopPropagation(); // 防止关闭章节
            
            // 显示内容，触发动画
            const content = document.getElementById('chapter-5-content');
            if (content) content.classList.add('visible');
            
            // 禁用触发器，以便下次点击背景可以关闭
            chapter5Trigger.style.pointerEvents = 'none';
        });
    }

    // 创建标签和线条
    clues.forEach(clue => {
        createClueElement(clue);
    });

    function createClueElement(clue) {
        // 1. 创建 DOM 标签
        const el = document.createElement('div');
        el.className = 'clue-label';
        el.style.left = `${clue.x}%`;
        el.style.top = `${clue.y}%`;
        el.style.fontSize = `${clue.scale}rem`; 
        const randomRotate = (Math.random() - 0.5) * 10;
        // 添加 translate(-50%, -50%) 以确保标签中心对齐坐标
        el.style.transform = `translate(-50%, -50%) rotate(${randomRotate}deg)`;
        el.innerHTML = `<div class="clue-text"><span class="clue-index">${clue.index}</span>·<span class="clue-content">${clue.text}</span></div>`;
        container.appendChild(el);

        // 事件绑定
        el.addEventListener('click', (e) => { 
            e.stopPropagation(); 
            openChapter(clue.id); 
        });
        el.addEventListener('mouseenter', () => { el.style.transform = `translate(-50%, -50%) scale(1.2) rotate(${randomRotate}deg)`; });
        el.addEventListener('mouseleave', () => { el.style.transform = `translate(-50%, -50%) rotate(${randomRotate}deg)`; });
    }

    function openChapter(chapterId) {
        // 先关闭所有
        closeAllChapters();

        if (chapterId === 1) {
            const sidebar = document.getElementById('narrative-sidebar');
            if(sidebar) sidebar.classList.add('visible');
            document.body.classList.add('mode-story'); // 第一章模式：主体右移
        } else if (chapterId === 2) {
            const chapter2 = document.getElementById('chapter-2');
            if(chapter2) chapter2.classList.add('visible');
            document.body.classList.add('mode-clean');
            const wrapper = document.getElementById('artifact-wrapper');
            if(wrapper) wrapper.style.opacity = '0';
        } else if (chapterId === 3) {
            const chapter3 = document.getElementById('chapter-3');
            if(chapter3) chapter3.classList.add('visible');
            document.body.classList.add('mode-clean');
            const wrapper = document.getElementById('artifact-wrapper');
            if(wrapper) wrapper.style.opacity = '0';
        } else if (chapterId === 4) {
            const chapter4 = document.getElementById('chapter-4');
            if(chapter4) chapter4.classList.add('visible');
            document.body.classList.add('mode-clean');
            const wrapper = document.getElementById('artifact-wrapper');
            if(wrapper) wrapper.style.opacity = '0';
        } else if (chapterId === 5) {
            const chapter5 = document.getElementById('chapter-5');
            if(chapter5) chapter5.classList.add('visible');
            document.body.classList.add('mode-clean');
            const wrapper = document.getElementById('artifact-wrapper');
            if(wrapper) wrapper.style.opacity = '0';
            
            // 重置第五章状态
            const trigger = document.getElementById('chapter-5-trigger');
            const content = document.getElementById('chapter-5-content');
            if(trigger) trigger.style.pointerEvents = 'auto'; // 重新启用触发器
            if(content) content.classList.remove('visible'); // 隐藏内容
        } else if (chapterId === 6) {
            const chapter6 = document.getElementById('chapter-6');
            if(chapter6) chapter6.classList.add('visible');
            document.body.classList.add('mode-clean');
            const wrapper = document.getElementById('artifact-wrapper');
            if(wrapper) wrapper.style.opacity = '0';
        } else if (chapterId === 7) {
            const chapter7 = document.getElementById('chapter-7');
            if(chapter7) chapter7.classList.add('visible');
            document.body.classList.add('mode-clean');
            const wrapper = document.getElementById('artifact-wrapper');
            if(wrapper) wrapper.style.opacity = '0';
            startChapter7Sequence();
        }
    }

    function closeAllChapters() {
        // 显式通过 ID 获取章节
        const sidebar = document.getElementById('narrative-sidebar');
        const chapter2 = document.getElementById('chapter-2');
        const chapter3 = document.getElementById('chapter-3');
        const chapter4 = document.getElementById('chapter-4');
        const chapter5 = document.getElementById('chapter-5');
        const chapter6 = document.getElementById('chapter-6');
        const chapter7 = document.getElementById('chapter-7');
        
        if (sidebar) sidebar.classList.remove('visible');
        if (chapter2) chapter2.classList.remove('visible');
        if (chapter3) chapter3.classList.remove('visible');
        if (chapter4) chapter4.classList.remove('visible');
        if (chapter5) chapter5.classList.remove('visible');
        if (chapter6) chapter6.classList.remove('visible');
        if (chapter7) {
            chapter7.classList.remove('visible');
            resetChapter7Sequence();
        }
        
        // 重置第五章状态
        const c5trigger = document.getElementById('chapter-5-trigger');
        const c5content = document.getElementById('chapter-5-content');
        if (c5trigger) c5trigger.style.pointerEvents = 'none'; // 关键修复
        if (c5content) c5content.classList.remove('visible');

        // 兼容可能的其他章节
        const chapters = document.querySelectorAll('.chapter-layer');
        chapters.forEach(c => c.classList.remove('visible'));
        
        document.body.classList.remove('mode-story');
        document.body.classList.remove('mode-clean');

        // 恢复主体
        const wrapper = document.getElementById('artifact-wrapper');
        if(wrapper) {
            wrapper.style.opacity = '1'; // 恢复默认透明度
            wrapper.style.marginLeft = '0'; // 恢复位置
        }
        
        // 重置章节内的交互状态（如关闭对话框）
        const dialogue = document.getElementById('final-dialogue');
        if(dialogue) dialogue.classList.remove('visible');
        
        const chapter2Details = document.getElementById('chapter-2-details');
        if(chapter2Details) chapter2Details.classList.remove('visible');
    }

    function startChapter7Sequence() {
        resetChapter7Sequence();

        const img27 = document.querySelector('.img-27');
        const img24 = document.querySelector('.img-24');
        const img25 = document.querySelector('.img-25');
        const finalWrapper = document.querySelector('.final-stage-wrapper');

        if (img27) img27.classList.add('active');

        chapter7Timers.push(setTimeout(() => {
            if (img27) img27.classList.remove('active');
            if (img24) img24.classList.add('active');
        }, 3000));

        chapter7Timers.push(setTimeout(() => {
            if (img24) img24.classList.remove('active');
            if (img25) img25.classList.add('active');
        }, 6000));

        chapter7Timers.push(setTimeout(() => {
            if (img25) img25.classList.remove('active');
            if (finalWrapper) finalWrapper.classList.add('active');
        }, 9000));
    }

    function resetChapter7Sequence() {
        chapter7Timers.forEach(timer => clearTimeout(timer));
        chapter7Timers = [];

        const activeElements = document.querySelectorAll('.seq-img.active, .final-stage-wrapper.active');
        activeElements.forEach(el => el.classList.remove('active'));
    }
});
