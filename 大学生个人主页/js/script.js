// 简单的交互效果
window.addEventListener('DOMContentLoaded', function() {
    // 加载本地存储的数据
    loadData();
    
    // 导航链接点击事件
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 滚动到目标部分
            const section = document.getElementById(this.getAttribute('href').substring(1));
            if (section) {
                section.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // 为标签添加点击效果
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            // 点击标签时的动画效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px)';
            }, 100);
        });
    });
    
    // 平滑滚动效果
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // 页面加载完成后的动画效果
    setTimeout(() => {
        document.querySelector('.profile-card').style.opacity = '1';
        // 学术背景部分的动画效果
        const academicCard = document.querySelector('.academic-card');
        if (academicCard) {
            academicCard.style.opacity = '1';
        }
        // 进阶加分信息部分的动画效果
        const advancedCard = document.querySelector('.advanced-card');
        if (advancedCard) {
            advancedCard.style.opacity = '1';
        }
        // 个性化补充信息部分的动画效果
        const personalCard = document.querySelector('.personal-card');
        if (personalCard) {
            personalCard.style.opacity = '1';
        }
    }, 100);
    
    // 为学术背景部分的链接添加悬停效果
    const academicLinks = document.querySelectorAll('.contact-info a');
    academicLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // 为个性化补充信息部分的链接添加悬停效果
    const personalLinks = document.querySelectorAll('.link-item');
    personalLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // 编辑按钮点击事件
    const editBtn = document.querySelector('.edit-btn');
    const editModal = document.getElementById('editModal');
    const closeBtn = document.querySelector('.close');
    const editForm = document.getElementById('editForm');
    
    editBtn.addEventListener('click', function() {
        editModal.style.display = 'block';
        // 填充表单数据
        document.getElementById('name').value = document.querySelector('.name').textContent;
        document.getElementById('bio').value = document.querySelector('.bio').textContent;
        document.getElementById('avatar').value = document.querySelector('.avatar').src;
        
        // 填充专业技能数据
        const skillItems = document.querySelectorAll('.skill-list li');
        let skillsText = '';
        skillItems.forEach(item => {
            skillsText += item.textContent + '\n';
        });
        document.getElementById('skills').value = skillsText.trim();
        
        // 填充标签数据
        const tagInputs = document.getElementById('tagInputs');
        tagInputs.innerHTML = '';
        const tags = document.querySelectorAll('.tag');
        tags.forEach(tag => {
            if (tag.textContent !== '+ 添加标签') {
                const tagInputGroup = document.createElement('div');
                tagInputGroup.className = 'tag-input-group';
                tagInputGroup.innerHTML = `
                    <input type="text" class="tag-input" value="${tag.textContent}">
                    <button type="button" class="remove-tag-btn">×</button>
                `;
                tagInputs.appendChild(tagInputGroup);
            }
        });
        
        // 为新添加的删除按钮添加事件
        addRemoveTagEvents();
    });
    
    // 关闭按钮点击事件
    closeBtn.addEventListener('click', function() {
        editModal.style.display = 'none';
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === editModal) {
            editModal.style.display = 'none';
        }
    });
    
    // 添加标签输入按钮点击事件
    document.getElementById('addTagInput').addEventListener('click', function() {
        const tagInputs = document.getElementById('tagInputs');
        const tagInputGroup = document.createElement('div');
        tagInputGroup.className = 'tag-input-group';
        tagInputGroup.innerHTML = `
            <input type="text" class="tag-input" placeholder="输入标签内容">
            <button type="button" class="remove-tag-btn">×</button>
        `;
        tagInputs.appendChild(tagInputGroup);
        
        // 为新添加的删除按钮添加事件
        addRemoveTagEvents();
    });
    
    // 为删除标签按钮添加事件
    function addRemoveTagEvents() {
        const removeTagBtns = document.querySelectorAll('.remove-tag-btn');
        removeTagBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                this.parentElement.remove();
            });
        });
    }
    
    // 表单提交事件
    editForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const name = document.getElementById('name').value;
        const bio = document.getElementById('bio').value;
        const avatar = document.getElementById('avatar').value;
        const skills = document.getElementById('skills').value;
        
        // 更新页面数据
        document.querySelector('.name').textContent = name;
        document.querySelector('.bio').textContent = bio;
        document.querySelector('.avatar').src = avatar;
        
        // 更新专业技能
        const skillList = document.querySelector('.skill-list');
        const skillLines = skills.split('\n');
        skillList.innerHTML = '';
        skillLines.forEach(line => {
            if (line.trim() !== '') {
                const li = document.createElement('li');
                li.textContent = line.trim();
                skillList.appendChild(li);
            }
        });
        
        // 更新标签
        const tagInputs = document.querySelectorAll('.tag-input');
        const tagsContainer = document.querySelector('.tags');
        // 清空现有标签（除了添加标签按钮）
        const addTagBtn = document.querySelector('.add-tag-btn');
        tagsContainer.innerHTML = '';
        tagsContainer.appendChild(addTagBtn);
        
        // 添加新标签
        tagInputs.forEach((input, index) => {
            if (input.value.trim() !== '') {
                const tag = document.createElement('span');
                tag.className = 'tag';
                tag.contentEditable = 'false';
                tag.textContent = input.value.trim();
                tagsContainer.insertBefore(tag, addTagBtn);
                
                // 为新标签添加动画延迟和持续时间
                const delay = (index % 5) * 0.5;
                const duration = 5 + (index % 3);
                tag.style.animationDelay = `${delay}s`;
                tag.style.animationDuration = `${duration}s`;
                
                // 为新标签添加点击效果
                tag.addEventListener('click', function() {
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'translateY(-4px) scale(1.05)';
                    }, 100);
                });
            }
        });
        
        // 保存数据到本地存储
        saveData();
        
        // 关闭模态框
        editModal.style.display = 'none';
    });
    
    // 添加标签按钮点击事件
    document.querySelector('.add-tag-btn').addEventListener('click', function() {
        editBtn.click();
    });
    
    // 保存数据到本地存储
    function saveData() {
        const data = {
            name: document.querySelector('.name').textContent,
            bio: document.querySelector('.bio').textContent,
            avatar: document.querySelector('.avatar').src,
            skills: [],
            tags: []
        };
        
        // 保存专业技能
        const skillItems = document.querySelectorAll('.skill-list li');
        skillItems.forEach(item => {
            data.skills.push(item.textContent);
        });
        
        // 保存标签
        const tags = document.querySelectorAll('.tag');
        tags.forEach(tag => {
            if (tag.textContent !== '+ 添加标签') {
                data.tags.push(tag.textContent);
            }
        });
        
        localStorage.setItem('profileData', JSON.stringify(data));
    }
    
    // 从本地存储加载数据
    function loadData() {
        const data = localStorage.getItem('profileData');
        if (data) {
            const profileData = JSON.parse(data);
            
            // 更新页面数据
            document.querySelector('.name').textContent = profileData.name;
            document.querySelector('.bio').textContent = profileData.bio;
            document.querySelector('.avatar').src = profileData.avatar;
            
            // 更新专业技能
            if (profileData.skills && profileData.skills.length > 0) {
                const skillList = document.querySelector('.skill-list');
                skillList.innerHTML = '';
                profileData.skills.forEach(skill => {
                    const li = document.createElement('li');
                    li.textContent = skill;
                    skillList.appendChild(li);
                });
            }
            
            // 更新标签
            const tagsContainer = document.querySelector('.tags');
            const addTagBtn = document.querySelector('.add-tag-btn');
            tagsContainer.innerHTML = '';
            tagsContainer.appendChild(addTagBtn);
            
            // 添加标签
            if (profileData.tags) {
                profileData.tags.forEach(tagText => {
                    const tag = document.createElement('span');
                    tag.className = 'tag';
                    tag.contentEditable = 'false';
                    tag.textContent = tagText;
                    tagsContainer.insertBefore(tag, addTagBtn);
                    
                    // 为新标签添加点击效果
                    tag.addEventListener('click', function() {
                        this.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            this.style.transform = 'translateY(-2px)';
                        }, 100);
                    });
                });
            }
        }
    }
});