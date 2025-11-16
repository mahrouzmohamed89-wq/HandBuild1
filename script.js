// بيانات التطبيق
const appData = {
    currentUser: null,
    users: JSON.parse(localStorage.getItem('benaaUsers')) || [],
    projects: JSON.parse(localStorage.getItem('benaaProjects')) || [
        // بيانات تجريبية للمشاريع
 
       
   
   

    ],
    requests: JSON.parse(localStorage.getItem('benaaRequests')) || [],
    ratings: JSON.parse(localStorage.getItem('benaaRatings')) || [],
    projectToDelete: null
};

// عناصر DOM
const elements = {
    // التنقل
    authButtons: document.getElementById('authButtons'),
    userMenu: document.getElementById('userMenu'),
    userAvatar: document.getElementById('userAvatar'),
    userName: document.getElementById('userName'),
    navLinks: document.getElementById('navLinks'),
    menuToggle: document.getElementById('menuToggle'),
    
    // الأزرار الرئيسية
    loginBtn: document.getElementById('loginBtn'),
    registerBtn: document.getElementById('registerBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    dashboardBtn: document.getElementById('dashboardBtn'),
    backToMainBtn: document.getElementById('backToMainBtn'),
    
    // النماذج
    loginModal: document.getElementById('loginModal'),
    registerModal: document.getElementById('registerModal'),
    addProjectModal: document.getElementById('addProjectModal'),
    editProjectModal: document.getElementById('editProjectModal'),
    requestServiceModal: document.getElementById('requestServiceModal'),
    confirmDeleteModal: document.getElementById('confirmDeleteModal'),
    providerProfileModal: document.getElementById('providerProfileModal'),
    rateProviderModal: document.getElementById('rateProviderModal'),
    
    // أزرار إغلاق النماذج
    closeLoginModal: document.getElementById('closeLoginModal'),
    closeRegisterModal: document.getElementById('closeRegisterModal'),
    closeAddProjectModal: document.getElementById('closeAddProjectModal'),
    closeEditProjectModal: document.getElementById('closeEditProjectModal'),
    closeRequestServiceModal: document.getElementById('closeRequestServiceModal'),
    closeConfirmDeleteModal: document.getElementById('closeConfirmDeleteModal'),
    closeProviderProfileModal: document.getElementById('closeProviderProfileModal'),
    closeRateProviderModal: document.getElementById('closeRateProviderModal'),
    
    // النماذج
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    addProjectForm: document.getElementById('addProjectForm'),
    editProjectForm: document.getElementById('editProjectForm'),
    requestServiceForm: document.getElementById('requestServiceForm'),
    rateProviderForm: document.getElementById('rateProviderForm'),
    
    // أزرار تأكيد الحذف
    confirmDeleteBtn: document.getElementById('confirmDeleteBtn'),
    cancelDeleteBtn: document.getElementById('cancelDeleteBtn'),
    
    // الصفحات
    mainContent: document.getElementById('mainContent'),
    userDashboard: document.getElementById('userDashboard'),
    
    // المشاريع
    projectsGrid: document.getElementById('projectsGrid'),
    userProjectsGrid: document.getElementById('userProjectsGrid'),
    addProjectBtn: document.getElementById('addProjectBtn'),
    dashboardAddProjectBtn: document.getElementById('dashboardAddProjectBtn'),
    
    // البحث والتصفية
    projectSearch: document.getElementById('projectSearch'),
    categoryFilter: document.getElementById('categoryFilter'),
    locationFilter: document.getElementById('locationFilter'),
    minBudget: document.getElementById('minBudget'),
    maxBudget: document.getElementById('maxBudget'),
    applyFilters: document.getElementById('applyFilters'),
    resetFilters: document.getElementById('resetFilters'),
    
    // لوحة التحكم
    dashboardUserName: document.getElementById('dashboardUserName'),
    serviceRequests: document.getElementById('serviceRequests'),
    activeProjects: document.getElementById('activeProjects'),
    completedProjects: document.getElementById('completedProjects'),
    userRating: document.getElementById('userRating'),
    requestsContainer: document.getElementById('requestsContainer'),
    
    // الملف الشخصي
    profileName: document.getElementById('profileName'),
    profileEmail: document.getElementById('profileEmail'),
    profilePhone: document.getElementById('profilePhone'),
    profileLocation: document.getElementById('profileLocation'),
    profileBio: document.getElementById('profileBio'),
    profileAvatar: document.getElementById('profileAvatar'),
    saveProfileBtn: document.getElementById('saveProfileBtn'),
    
    // أزرار التسجيل
    registerClientBtn: document.querySelector('.register-client-btn'),
    registerProviderBtn: document.querySelector('.register-provider-btn'),
    
    // روابط النماذج
    showRegisterFromLogin: document.getElementById('showRegisterFromLogin'),
    showLoginFromRegister: document.getElementById('showLoginFromRegister'),
    
    // رسائل التنبيه
    messageContainer: document.getElementById('messageContainer')
};

// دالة تهيئة التطبيق
function initApp() {
    console.log('تهيئة التطبيق...');
    
    // تحميل المستخدم المحفوظ
    const savedUser = localStorage.getItem('benaaCurrentUser');
    if (savedUser) {
        try {
            appData.currentUser = JSON.parse(savedUser);
            updateUIForLoggedInUser();
        } catch(e) {
            console.error('خطأ في تحليل بيانات المستخدم:', e);
            localStorage.removeItem('benaaCurrentUser');
        }
    }
    
    // تحميل المشاريع
    loadProjects();
    
    // إعداد مستمعي الأحداث
    setupEventListeners();
    
    // تفعيل تأثيرات التمرير
    setupScrollEffects();
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // أحداث التنقل
    if (elements.loginBtn) {
        elements.loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal('loginModal');
        });
    }
    
    if (elements.registerBtn) {
        elements.registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal('registerModal');
        });
    }
    
    if (elements.logoutBtn) {
        elements.logoutBtn.addEventListener('click', handleLogout);
    }
    
    if (elements.dashboardBtn) {
        elements.dashboardBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showDashboard();
        });
    }
    
    if (elements.backToMainBtn) {
        elements.backToMainBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showMainContent();
        });
    }
    
    // أحداث القائمة المحمولة
    if (elements.menuToggle) {
        elements.menuToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // أحداث النماذج
    if (elements.closeLoginModal) {
        elements.closeLoginModal.addEventListener('click', () => hideModal('loginModal'));
    }
    
    if (elements.closeRegisterModal) {
        elements.closeRegisterModal.addEventListener('click', () => hideModal('registerModal'));
    }
    
    if (elements.closeAddProjectModal) {
        elements.closeAddProjectModal.addEventListener('click', () => hideModal('addProjectModal'));
    }
    
    if (elements.closeEditProjectModal) {
        elements.closeEditProjectModal.addEventListener('click', () => hideModal('editProjectModal'));
    }
    
    if (elements.closeRequestServiceModal) {
        elements.closeRequestServiceModal.addEventListener('click', () => hideModal('requestServiceModal'));
    }
    
    if (elements.closeConfirmDeleteModal) {
        elements.closeConfirmDeleteModal.addEventListener('click', () => hideModal('confirmDeleteModal'));
    }
    
    if (elements.closeProviderProfileModal) {
        elements.closeProviderProfileModal.addEventListener('click', () => hideModal('providerProfileModal'));
    }
    
    if (elements.closeRateProviderModal) {
        elements.closeRateProviderModal.addEventListener('click', () => hideModal('rateProviderModal'));
    }
    
    // أحداث إرسال النماذج
    if (elements.loginForm) {
        elements.loginForm.addEventListener('submit', handleLogin);
    }
    
    if (elements.registerForm) {
        elements.registerForm.addEventListener('submit', handleRegister);
    }
    
    if (elements.addProjectForm) {
        elements.addProjectForm.addEventListener('submit', handleAddProject);
    }
    
    if (elements.editProjectForm) {
        elements.editProjectForm.addEventListener('submit', handleEditProject);
    }
    
    if (elements.requestServiceForm) {
        elements.requestServiceForm.addEventListener('submit', handleRequestService);
    }
    
    if (elements.rateProviderForm) {
        elements.rateProviderForm.addEventListener('submit', handleRateProvider);
    }
    
    // أحداث تأكيد الحذف
    if (elements.confirmDeleteBtn) {
        elements.confirmDeleteBtn.addEventListener('click', confirmDeleteProject);
    }
    
    if (elements.cancelDeleteBtn) {
        elements.cancelDeleteBtn.addEventListener('click', () => hideModal('confirmDeleteModal'));
    }
    
    // أحداث أزرار التسجيل
    if (elements.registerClientBtn) {
        elements.registerClientBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal('registerModal');
            document.getElementById('registerType').value = 'client';
        });
    }
    
    if (elements.registerProviderBtn) {
        elements.registerProviderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showModal('registerModal');
            document.getElementById('registerType').value = 'provider';
        });
    }
    
    // روابط النماذج
    if (elements.showRegisterFromLogin) {
        elements.showRegisterFromLogin.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal('loginModal');
            showModal('registerModal');
        });
    }
    
    if (elements.showLoginFromRegister) {
        elements.showLoginFromRegister.addEventListener('click', (e) => {
            e.preventDefault();
            hideModal('registerModal');
            showModal('loginModal');
        });
    }
    
    // أحداث المشاريع
    if (elements.addProjectBtn) {
        elements.addProjectBtn.addEventListener('click', () => showModal('addProjectModal'));
    }
    
    if (elements.dashboardAddProjectBtn) {
        elements.dashboardAddProjectBtn.addEventListener('click', () => showModal('addProjectModal'));
    }
    
    // أحداث البحث والتصفية
    if (elements.projectSearch) {
        elements.projectSearch.addEventListener('input', filterProjects);
    }
    
    if (elements.categoryFilter) {
        elements.categoryFilter.addEventListener('change', filterProjects);
    }
    
    if (elements.locationFilter) {
        elements.locationFilter.addEventListener('change', filterProjects);
    }
    
    if (elements.minBudget) {
        elements.minBudget.addEventListener('input', filterProjects);
    }
    
    if (elements.maxBudget) {
        elements.maxBudget.addEventListener('input', filterProjects);
    }
    
    if (elements.applyFilters) {
        elements.applyFilters.addEventListener('click', filterProjects);
    }
    
    if (elements.resetFilters) {
        elements.resetFilters.addEventListener('click', resetAllFilters);
    }
    
    // أحداث لوحة التحكم
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchDashboardTab(this.dataset.tab);
        });
    });
    
    // أحداث الملف الشخصي
    if (elements.saveProfileBtn) {
        elements.saveProfileBtn.addEventListener('click', saveProfile);
    }
    
    // أحداث تحميل الصورة الشخصية
    if (elements.profileAvatar) {
        elements.profileAvatar.addEventListener('change', handleAvatarUpload);
    }
    
    // إغلاق النماذج عند النقر خارجها
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
    
    // التمرير السلس للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// دالة عرض النماذج
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
    }
}

// دالة إخفاء النماذج
function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// دالة تبديل القائمة المحمولة
function toggleMobileMenu() {
    if (elements.navLinks) {
        elements.navLinks.classList.toggle('active');
    }
    if (elements.authButtons) {
        elements.authButtons.classList.toggle('active');
    }
}

// دالة تحويل الصورة إلى Base64
function convertImageToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// دالة تحميل المشاريع
function loadProjects(filteredProjects = null) {
    console.log('تحميل المشاريع...', appData.projects);
    
    if (!elements.projectsGrid) return;
    
    let projectsToShow = filteredProjects || appData.projects.filter(p => p.status === 'active');
    
    if (projectsToShow.length === 0) {
        elements.projectsGrid.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-search"></i>
                <h3>لا توجد مشاريع متاحة حالياً</h3>
                <p>كن أول من يضيف مشروعاً جديداً</p>
                ${!appData.currentUser ? 
                    '<button class="btn" onclick="showModal(\'registerModal\')">سجل الآن</button>' : 
                    ''}
            </div>
        `;
        return;
    }
    
    elements.projectsGrid.innerHTML = projectsToShow.map(project => {
        const provider = appData.users.find(u => u.id === project.providerId) || 
                        { name: project.providerName, avatar: null };
        
        const providerRating = calculateProviderRating(project.providerId);
        
        const imageStyle = project.image ? 
            `background-image: url(${project.image}); background-size: cover; background-position: center;` :
            `background: linear-gradient(45deg, #${Math.floor(Math.random()*16777215).toString(16)}, #${Math.floor(Math.random()*16777215).toString(16)});`;
        
        return `
        <div class="project-card fade-in">
            <div class="project-image" style="${imageStyle}">
                <span class="project-category">${project.category}</span>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-meta">
                    <div class="project-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${project.location}</span>
                    </div>
                    <span>${project.duration} يوم</span>
                </div>
                <div class="project-meta">
                    <span>الميزانية</span>
                    <span class="project-price">${project.budget.toLocaleString()} د.ج</span>
                </div>
                <div class="project-provider" style="cursor: pointer;" onclick="showProviderProfile(${project.providerId})">
                    <div class="provider-avatar" style="${provider.avatar ? `background-image: url(${provider.avatar}); background-size: cover;` : ''}">
                        ${!provider.avatar ? provider.name.charAt(0) : ''}
                    </div>
                    <div>
                        <span>${provider.name}</span>
                        <div class="provider-rating">
                            ${generateStarRating(providerRating.average)}
                            <span>(${providerRating.count})</span>
                        </div>
                    </div>
                </div>
                <div style="margin-top: 20px;">
                    ${getProjectActionButton(project)}
                </div>
                ${appData.currentUser && appData.currentUser.id === project.providerId ? `
                    <div style="margin-top: 15px; display: flex; gap: 10px;">
                        <button class="btn btn-warning edit-project-btn" data-project-id="${project.id}" style="flex: 1;">
                            <i class="fas fa-edit"></i> تعديل
                        </button>
                        <button class="btn btn-error delete-project-btn" data-project-id="${project.id}" style="flex: 1;">
                            <i class="fas fa-trash"></i> حذف
                        </button>
                    </div>
                ` : ''}
            </div>
        </div>
        `;
    }).join('');
    
    // إضافة مستمعي الأحداث لأزرار طلب الخدمة
    setupProjectButtons();
    
    // تفعيل تأثيرات الظهور
    observeElements();
}

// دالة الحصول على زر العمل للمشروع
function getProjectActionButton(project) {
    if (!appData.currentUser) {
        return '<p style="text-align: center; color: #666; padding: 10px;">سجل دخول كعميل لطلب الخدمة</p>';
    }
    
    if (appData.currentUser.type === 'client') {
        // التحقق من وجود طلب سابق
        const existingRequest = appData.requests.find(r => 
            r.projectId === project.id && r.clientId === appData.currentUser.id
        );
        
        if (existingRequest) {
            let statusText = 'قيد الانتظار';
            let statusClass = 'status-pending';
            
            if (existingRequest.status === 'accepted') {
                statusText = 'مقبول';
                statusClass = 'status-accepted';
            } else if (existingRequest.status === 'rejected') {
                statusText = 'مرفوض';
                statusClass = 'status-rejected';
            }
            
            return `<p class="request-status ${statusClass}" style="text-align: center; padding: 10px;">${statusText}</p>`;
        }
        
        return `<button class="btn request-service-btn" data-project-id="${project.id}" style="width: 100%;">طلب الخدمة</button>`;
    }
    
    if (appData.currentUser.id === project.providerId) {
        return '<p style="text-align: center; color: var(--primary-color); padding: 10px; font-weight: bold;">مشروعك</p>';
    }
    
    return '<p style="text-align: center; color: #666; padding: 10px;">أنت مسجل كمقدم خدمة</p>';
}

// إعداد أزرار المشاريع
function setupProjectButtons() {
    document.querySelectorAll('.request-service-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!appData.currentUser) {
                showMessage('يجب تسجيل الدخول لطلب الخدمة', 'error');
                showModal('loginModal');
                return;
            }
            
            if (appData.currentUser.type !== 'client') {
                showMessage('يجب أن تكون مسجلاً كعميل لطلب الخدمة', 'error');
                return;
            }
            
            document.getElementById('requestProjectId').value = this.dataset.projectId;
            showModal('requestServiceModal');
        });
    });
    
    // أزرار التعديل والحذف في القسم الرئيسي
    document.querySelectorAll('.edit-project-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showEditProjectModal(parseInt(this.dataset.projectId));
        });
    });
    
    document.querySelectorAll('.delete-project-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showDeleteConfirmation(parseInt(this.dataset.projectId));
        });
    });
}

// عرض الملف الشخصي للبائع
function showProviderProfile(providerId) {
    const provider = appData.users.find(u => u.id === providerId);
    if (!provider) {
        showMessage('الملف الشخصي غير موجود', 'error');
        return;
    }
    
    const providerProjects = appData.projects.filter(p => p.providerId === providerId && p.status === 'active');
    const providerRating = calculateProviderRating(providerId);
    
    const modalContent = `
        <div class="modal" id="providerProfileModal">
            <div class="modal-content" style="max-width: 700px;">
                <span class="close-modal" id="closeProviderProfileModal">&times;</span>
                <div class="provider-profile-header">
                    <div class="provider-avatar-large" style="${provider.avatar ? `background-image: url(${provider.avatar}); background-size: cover;` : ''}">
                        ${!provider.avatar ? provider.name.charAt(0) : ''}
                    </div>
                    <div class="provider-info">
                        <h2>${provider.name}</h2>
                        <p><i class="fas fa-map-marker-alt"></i> ${provider.location || 'غير محدد'}</p>
                        <div class="provider-rating-large">
                            ${generateStarRating(providerRating.average)}
                            <span>(${providerRating.count} تقييم)</span>
                        </div>
                        ${appData.currentUser && appData.currentUser.type === 'client' && appData.currentUser.id !== providerId ? `
                            <button class="btn btn-secondary" onclick="showRateProviderModal(${providerId})">
                                <i class="fas fa-star"></i> قيم البائع
                            </button>
                        ` : ''}
                    </div>
                </div>
                
                ${provider.bio ? `
                    <div class="provider-bio">
                        <h3>نبذة عن البائع</h3>
                        <p>${provider.bio}</p>
                    </div>
                ` : ''}
                
                <div class="provider-projects">
                    <h3>مشاريع البائع (${providerProjects.length})</h3>
                    <div class="projects-grid-small">
                        ${providerProjects.slice(0, 4).map(project => `
                            <div class="project-card-small">
                                <h4>${project.title}</h4>
                                <p>${project.category}</p>
                                <span class="project-price">${project.budget.toLocaleString()} د.ج</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="provider-ratings">
                    <h3>آخر التقييمات</h3>
                    <div class="ratings-list">
                        ${getProviderRecentRatings(providerId)}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إزالة النموذج السابق إن وجد
    const existingModal = document.getElementById('providerProfileModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // إضافة النموذج الجديد
    document.body.insertAdjacentHTML('beforeend', modalContent);
    
    // إضافة مستمع الحدث لإغلاق النموذج
    document.getElementById('closeProviderProfileModal').addEventListener('click', () => {
        document.getElementById('providerProfileModal').remove();
    });
    
    // عرض النموذج
    document.getElementById('providerProfileModal').style.display = 'flex';
}

// عرض نموذج تقييم البائع
function showRateProviderModal(providerId) {
    const provider = appData.users.find(u => u.id === providerId);
    if (!provider) return;
    
    const modalContent = `
        <div class="modal" id="rateProviderModal">
            <div class="modal-content">
                <span class="close-modal" id="closeRateProviderModal">&times;</span>
                <h2 class="form-title">تقييم البائع: ${provider.name}</h2>
                <form id="rateProviderForm">
                    <input type="hidden" id="rateProviderId" value="${providerId}">
                    <div class="form-group">
                        <label>التقييم</label>
                        <div class="star-rating-input">
                            ${[5,4,3,2,1].map(star => `
                                <input type="radio" id="star${star}" name="rating" value="${star}">
                                <label for="star${star}" class="star-label">★</label>
                            `).join('')}
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="ratingComment">تعليق (اختياري)</label>
                        <textarea id="ratingComment" class="form-control" placeholder="شارك تجربتك مع هذا البائع..."></textarea>
                    </div>
                    <button type="submit" class="btn" style="width: 100%;">إرسال التقييم</button>
                </form>
            </div>
        </div>
    `;
    
    // إزالة النموذج السابق إن وجد
    const existingModal = document.getElementById('rateProviderModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // إضافة النموذج الجديد
    document.body.insertAdjacentHTML('beforeend', modalContent);
    
    // إضافة مستمعي الأحداث
    document.getElementById('closeRateProviderModal').addEventListener('click', () => {
        document.getElementById('rateProviderModal').remove();
    });
    
    document.getElementById('rateProviderForm').addEventListener('submit', handleRateProvider);
    
    // عرض النموذج
    document.getElementById('rateProviderModal').style.display = 'flex';
}

// معالجة تقييم البائع
function handleRateProvider(e) {
    e.preventDefault();
    
    if (!appData.currentUser || appData.currentUser.type !== 'client') {
        showMessage('يجب أن تكون مسجلاً كعميل لتقييم البائع', 'error');
        return;
    }
    
    const providerId = parseInt(document.getElementById('rateProviderId').value);
    const rating = parseInt(document.querySelector('input[name="rating"]:checked')?.value);
    const comment = document.getElementById('ratingComment').value;
    
    if (!rating) {
        showMessage('يرجى اختيار تقييم', 'error');
        return;
    }
    
    // التحقق من وجود تقييم سابق
    const existingRating = appData.ratings.find(r => 
        r.providerId === providerId && r.clientId === appData.currentUser.id
    );
    
    if (existingRating) {
        // تحديث التقييم الموجود
        existingRating.rating = rating;
        existingRating.comment = comment;
        existingRating.updatedAt = new Date().toISOString();
    } else {
        // إضافة تقييم جديد
        const newRating = {
            id: Date.now(),
            providerId,
            clientId: appData.currentUser.id,
            clientName: appData.currentUser.name,
            rating,
            comment,
            createdAt: new Date().toISOString()
        };
        appData.ratings.push(newRating);
    }
    
    localStorage.setItem('benaaRatings', JSON.stringify(appData.ratings));
    
    document.getElementById('rateProviderModal').remove();
    showMessage('تم إرسال التقييم بنجاح!', 'success');
    
    // إعادة تحميل المشاريع لتحديث التقييمات
    loadProjects();
}

// حساب تقييم البائع
function calculateProviderRating(providerId) {
    const providerRatings = appData.ratings.filter(r => r.providerId === providerId);
    
    if (providerRatings.length === 0) {
        return { average: 0, count: 0 };
    }
    
    const sum = providerRatings.reduce((acc, rating) => acc + rating.rating, 0);
    const average = sum / providerRatings.length;
    
    return { average: Math.round(average * 10) / 10, count: providerRatings.length };
}

// توليد نجوم التقييم
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    // نجوم ممتلئة
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star star-filled"></i>';
    }
    
    // نجمة نصف ممتلئة
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt star-filled"></i>';
    }
    
    // نجوم فارغة
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star star-empty"></i>';
    }
    
    return stars;
}

// الحصول على آخر تقييمات البائع
function getProviderRecentRatings(providerId) {
    const providerRatings = appData.ratings
        .filter(r => r.providerId === providerId)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);
    
    if (providerRatings.length === 0) {
        return '<p style="text-align: center; color: #666;">لا توجد تقييمات بعد</p>';
    }
    
    return providerRatings.map(rating => `
        <div class="rating-item">
            <div class="rating-header">
                <strong>${rating.clientName}</strong>
                <div class="rating-stars">
                    ${generateStarRating(rating.rating)}
                </div>
            </div>
            ${rating.comment ? `<p class="rating-comment">${rating.comment}</p>` : ''}
            <small class="rating-date">${new Date(rating.createdAt).toLocaleDateString('ar-DZ')}</small>
        </div>
    `).join('');
}

// معالجة تحميل الصورة الشخصية
async function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    try {
        const avatarBase64 = await convertImageToBase64(file);
        
        // عرض معاينة الصورة
        const preview = document.getElementById('avatarPreview');
        if (preview) {
            preview.innerHTML = `
                <img src="${avatarBase64}" alt="معاينة الصورة الشخصية" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">
            `;
        }
        
        // حفظ الصورة مؤقتاً
        appData.tempAvatar = avatarBase64;
        
    } catch (error) {
        showMessage('خطأ في تحميل الصورة', 'error');
    }
}

// تصفية المشاريع
function filterProjects() {
    const searchTerm = elements.projectSearch?.value.toLowerCase() || '';
    const category = elements.categoryFilter?.value || '';
    const location = elements.locationFilter?.value || '';
    const minBudgetValue = elements.minBudget?.value ? parseInt(elements.minBudget.value) : 0;
    const maxBudgetValue = elements.maxBudget?.value ? parseInt(elements.maxBudget.value) : Infinity;
    
    const filteredProjects = appData.projects.filter(project => {
        const matchesSearch = project.title.toLowerCase().includes(searchTerm) || 
                            project.description.toLowerCase().includes(searchTerm) ||
                            project.providerName.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || project.category === category;
        const matchesLocation = !location || project.location === location;
        const matchesBudget = project.budget >= minBudgetValue && project.budget <= maxBudgetValue;
        const isActive = project.status === 'active';
        
        return matchesSearch && matchesCategory && matchesLocation && matchesBudget && isActive;
    });
    
    loadProjects(filteredProjects);
}

// إعادة تعيين الفلاتر
function resetAllFilters() {
    if (elements.projectSearch) elements.projectSearch.value = '';
    if (elements.categoryFilter) elements.categoryFilter.value = '';
    if (elements.locationFilter) elements.locationFilter.value = '';
    if (elements.minBudget) elements.minBudget.value = '';
    if (elements.maxBudget) elements.maxBudget.value = '';
    loadProjects();
}

// معالجة تسجيل الدخول
function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = appData.users.find(u => u.email === email && u.password === password);
    
    if (user) {
        appData.currentUser = user;
        localStorage.setItem('benaaCurrentUser', JSON.stringify(user));
        updateUIForLoggedInUser();
        hideModal('loginModal');
        elements.loginForm.reset();
        showMessage('تم تسجيل الدخول بنجاح!', 'success');
        loadProjects(); // إعادة تحميل المشاريع لتحديث الأزرار
    } else {
        showMessage('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
    }
}

// معالجة التسجيل
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const type = document.getElementById('registerType').value;
    
    if (appData.users.find(u => u.email === email)) {
        showMessage('هذا البريد الإلكتروني مسجل بالفعل', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        type,
        phone: '',
        location: '',
        bio: '',
        avatar: null,
        joinDate: new Date().toISOString()
    };
    
    appData.users.push(newUser);
    localStorage.setItem('benaaUsers', JSON.stringify(appData.users));
    
    appData.currentUser = newUser;
    localStorage.setItem('benaaCurrentUser', JSON.stringify(newUser));
    
    updateUIForLoggedInUser();
    hideModal('registerModal');
    elements.registerForm.reset();
    showMessage('تم إنشاء الحساب بنجاح!', 'success');
    loadProjects(); // إعادة تحميل المشاريع لتحديث الأزرار
}

// معالجة إضافة مشروع
async function handleAddProject(e) {
    e.preventDefault();
    
    if (!appData.currentUser || appData.currentUser.type !== 'provider') {
        showMessage('يجب أن تكون مسجلاً كمقدم خدمة لإضافة مشروع', 'error');
        return;
    }
    
    const title = document.getElementById('projectTitle').value;
    const description = document.getElementById('projectDescription').value;
    const category = document.getElementById('projectCategory').value;
    const budget = document.getElementById('projectBudget').value;
    const location = document.getElementById('projectLocation').value;
    const duration = document.getElementById('projectDuration').value;
    const imageFile = document.getElementById('projectImage').files[0];
    
    let imageBase64 = null;
    if (imageFile) {
        try {
            imageBase64 = await convertImageToBase64(imageFile);
        } catch (error) {
            showMessage('خطأ في تحميل الصورة', 'error');
            return;
        }
    }
    
    const newProject = {
        id: Date.now(),
        title,
        description,
        category,
        budget: parseInt(budget),
        location,
        duration: parseInt(duration),
        providerId: appData.currentUser.id,
        providerName: appData.currentUser.name,
        status: 'active',
        image: imageBase64,
        createdAt: new Date().toISOString()
    };
    
    appData.projects.push(newProject);
    localStorage.setItem('benaaProjects', JSON.stringify(appData.projects));
    
    hideModal('addProjectModal');
    elements.addProjectForm.reset();
    
    // إعادة تحميل المشاريع
    loadProjects();
    if (elements.userDashboard.style.display !== 'none') {
        loadUserProjects();
    }
    
    showMessage('تم إضافة المشروع بنجاح!', 'success');
}

// معالجة تعديل مشروع
async function handleEditProject(e) {
    e.preventDefault();
    
    const projectId = parseInt(document.getElementById('editProjectId').value);
    const title = document.getElementById('editProjectTitle').value;
    const description = document.getElementById('editProjectDescription').value;
    const category = document.getElementById('editProjectCategory').value;
    const budget = document.getElementById('editProjectBudget').value;
    const location = document.getElementById('editProjectLocation').value;
    const duration = document.getElementById('editProjectDuration').value;
    const imageFile = document.getElementById('editProjectImage').files[0];
    
    const projectIndex = appData.projects.findIndex(p => p.id === projectId);
    
    if (projectIndex !== -1) {
        let imageBase64 = appData.projects[projectIndex].image; // الاحتفاظ بالصورة الحالية
        
        if (imageFile) {
            try {
                imageBase64 = await convertImageToBase64(imageFile);
            } catch (error) {
                showMessage('خطأ في تحميل الصورة', 'error');
                return;
            }
        }
        
        appData.projects[projectIndex] = {
            ...appData.projects[projectIndex],
            title,
            description,
            category,
            budget: parseInt(budget),
            location,
            duration: parseInt(duration),
            image: imageBase64,
            updatedAt: new Date().toISOString()
        };
        
        localStorage.setItem('benaaProjects', JSON.stringify(appData.projects));
        
        hideModal('editProjectModal');
        elements.editProjectForm.reset();
        
        // إعادة تحميل المشاريع
        loadProjects();
        if (elements.userDashboard.style.display !== 'none') {
            loadUserProjects();
        }
        
        showMessage('تم تحديث المشروع بنجاح!', 'success');
    }
}

// عرض نموذج تعديل المشروع
function showEditProjectModal(projectId) {
    const project = appData.projects.find(p => p.id === projectId);
    
    if (!project) {
        showMessage('المشروع غير موجود', 'error');
        return;
    }
    
    // التحقق من الصلاحية
    if (!appData.currentUser || appData.currentUser.id !== project.providerId) {
        showMessage('ليس لديك صلاحية لتعديل هذا المشروع', 'error');
        return;
    }
    
    // ملء النموذج بالبيانات الحالية
    document.getElementById('editProjectId').value = project.id;
    document.getElementById('editProjectTitle').value = project.title;
    document.getElementById('editProjectDescription').value = project.description;
    document.getElementById('editProjectCategory').value = project.category;
    document.getElementById('editProjectBudget').value = project.budget;
    document.getElementById('editProjectLocation').value = project.location;
    document.getElementById('editProjectDuration').value = project.duration;
    
    // عرض الصورة الحالية إن وجدت
    const currentImagePreview = document.getElementById('currentImagePreview');
    if (project.image) {
        currentImagePreview.innerHTML = `
            <p>الصورة الحالية:</p>
            <img src="${project.image}" alt="صورة المشروع الحالية" style="max-width: 200px; max-height: 150px; border-radius: 8px; object-fit: cover;">
        `;
    } else {
        currentImagePreview.innerHTML = '<p>لا توجد صورة حالية</p>';
    }
    
    showModal('editProjectModal');
}

// عرض نموذج تأكيد الحذف
function showDeleteConfirmation(projectId) {
    const project = appData.projects.find(p => p.id === projectId);
    
    if (!project) {
        showMessage('المشروع غير موجود', 'error');
        return;
    }
    
    // التحقق من الصلاحية
    if (!appData.currentUser || appData.currentUser.id !== project.providerId) {
        showMessage('ليس لديك صلاحية لحذف هذا المشروع', 'error');
        return;
    }
    
    appData.projectToDelete = projectId;
    showModal('confirmDeleteModal');
}

// تأكيد حذف المشروع
function confirmDeleteProject() {
    if (!appData.projectToDelete) return;
    
    const projectIndex = appData.projects.findIndex(p => p.id === appData.projectToDelete);
    
    if (projectIndex !== -1) {
        // حذف المشروع
        appData.projects.splice(projectIndex, 1);
        localStorage.setItem('benaaProjects', JSON.stringify(appData.projects));
        
        // حذف الطلبات المرتبطة بالمشروع
        appData.requests = appData.requests.filter(r => r.projectId !== appData.projectToDelete);
        localStorage.setItem('benaaRequests', JSON.stringify(appData.requests));
        
        hideModal('confirmDeleteModal');
        appData.projectToDelete = null;
        
        // إعادة تحميل المشاريع
        loadProjects();
        if (elements.userDashboard.style.display !== 'none') {
            loadUserProjects();
        }
        
        showMessage('تم حذف المشروع بنجاح!', 'success');
    }
}

// معالجة طلب خدمة
function handleRequestService(e) {
    e.preventDefault();
    
    if (!appData.currentUser || appData.currentUser.type !== 'client') {
        showMessage('يجب أن تكون مسجلاً كعميل لطلب الخدمة', 'error');
        return;
    }
    
    const projectId = parseInt(document.getElementById('requestProjectId').value);
    const message = document.getElementById('requestMessage').value;
    const budget = parseInt(document.getElementById('requestBudget').value);
    const timeline = parseInt(document.getElementById('requestTimeline').value);
    
    const project = appData.projects.find(p => p.id === projectId);
    
    if (!project) {
        showMessage('المشروع غير موجود', 'error');
        return;
    }
    
    // التحقق من وجود طلب سابق
    const existingRequest = appData.requests.find(r => 
        r.projectId === projectId && r.clientId === appData.currentUser.id
    );
    
    if (existingRequest) {
        showMessage('لقد قمت بطلب هذه الخدمة من قبل', 'error');
        return;
    }
    
    const newRequest = {
        id: Date.now(),
        projectId,
        projectTitle: project.title,
        clientId: appData.currentUser.id,
        clientName: appData.currentUser.name,
        providerId: project.providerId,
        providerName: project.providerName,
        message,
        clientBudget: budget,
        clientTimeline: timeline,
        status: 'pending',
        createdAt: new Date().toISOString()
    };
    
    appData.requests.push(newRequest);
    localStorage.setItem('benaaRequests', JSON.stringify(appData.requests));
    
    hideModal('requestServiceModal');
    elements.requestServiceForm.reset();
    
    // إعادة تحميل المشاريع لتحديث حالة الأزرار
    loadProjects();
    
    showMessage('تم إرسال طلب الخدمة بنجاح!', 'success');
}

// معالجة تسجيل الخروج
function handleLogout(e) {
    e.preventDefault();
    appData.currentUser = null;
    localStorage.removeItem('benaaCurrentUser');
    updateUIForLoggedOutUser();
    showMessage('تم تسجيل الخروج بنجاح', 'success');
}

// تحديث واجهة المستخدم بعد تسجيل الدخول
function updateUIForLoggedInUser() {
    if (elements.authButtons) elements.authButtons.style.display = 'none';
    if (elements.userMenu) elements.userMenu.style.display = 'flex';
    if (elements.userName) elements.userName.textContent = appData.currentUser.name;
    if (elements.userAvatar) {
        if (appData.currentUser.avatar) {
            elements.userAvatar.style.backgroundImage = `url(${appData.currentUser.avatar})`;
            elements.userAvatar.style.backgroundSize = 'cover';
            elements.userAvatar.textContent = '';
        } else {
            elements.userAvatar.textContent = appData.currentUser.name.charAt(0);
        }
    }
    if (elements.dashboardUserName) elements.dashboardUserName.textContent = appData.currentUser.name;
    
    // إظهار/إخفاء أزرار بناءً على نوع المستخدم
    if (appData.currentUser.type === 'provider') {
        if (elements.addProjectBtn) elements.addProjectBtn.style.display = 'block';
        if (elements.dashboardAddProjectBtn) elements.dashboardAddProjectBtn.style.display = 'block';
    } else {
        if (elements.addProjectBtn) elements.addProjectBtn.style.display = 'none';
        if (elements.dashboardAddProjectBtn) elements.dashboardAddProjectBtn.style.display = 'none';
    }
    
    // تحديث الإحصائيات
    updateDashboardStats();
    
    // تحميل البيانات الخاصة بالمستخدم
    loadUserProjects();
    
    // تحديث الملف الشخصي
    updateProfileForm();
}

// تحديث واجهة المستخدم بعد تسجيل الخروج
function updateUIForLoggedOutUser() {
    if (elements.authButtons) elements.authButtons.style.display = 'flex';
    if (elements.userMenu) elements.userMenu.style.display = 'none';
    
    // إظهار المحتوى الرئيسي وإخفاء لوحة التحكم
    showMainContent();
    
    // إعادة تحميل المشاريع
    loadProjects();
}

// عرض المحتوى الرئيسي
function showMainContent() {
    if (elements.mainContent) elements.mainContent.style.display = 'block';
    if (elements.userDashboard) elements.userDashboard.style.display = 'none';
}

// عرض لوحة التحكم
function showDashboard() {
    if (elements.mainContent) elements.mainContent.style.display = 'none';
    if (elements.userDashboard) elements.userDashboard.style.display = 'block';
    
    // تحديث البيانات
    updateDashboardStats();
    loadUserProjects();
    loadUserRequests();
}

// تبديل تبويبات لوحة التحكم
function switchDashboardTab(tabId) {
    // إزالة الفئة النشطة من جميع الأزرار والمحتوى
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.dashboard-content').forEach(content => content.classList.remove('active'));
    
    // إضافة الفئة النشطة للزر والمحتوى المحدد
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(tabId).classList.add('active');
    
    // تحميل البيانات المناسبة
    if (tabId === 'projects-tab') {
        loadUserProjects();
    } else if (tabId === 'requests-tab') {
        loadUserRequests();
    }
}

// تحميل مشاريع المستخدم
function loadUserProjects() {
    if (!elements.userProjectsGrid || !appData.currentUser) return;
    
    let userProjects;
    
    if (appData.currentUser.type === 'provider') {
        // للمقدمين: عرض مشاريعهم فقط
        userProjects = appData.projects.filter(p => p.providerId === appData.currentUser.id);
    } else {
        // للعملاء: عرض المشاريع التي طلبوا خدماتها
        const userRequestedProjects = appData.requests
            .filter(r => r.clientId === appData.currentUser.id)
            .map(r => r.projectId);
        
        userProjects = appData.projects.filter(p => userRequestedProjects.includes(p.id));
    }
    
    if (userProjects.length === 0) {
        elements.userProjectsGrid.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-folder-open"></i>
                <h3>لا توجد مشاريع</h3>
                <p>${appData.currentUser.type === 'provider' ? 'قم بإضافة مشروع جديد لعرضه هنا' : 'لم تطلب أي خدمات بعد'}</p>
            </div>
        `;
        return;
    }
    
    elements.userProjectsGrid.innerHTML = userProjects.map(project => {
        const projectRequests = appData.requests.filter(r => r.projectId === project.id);
        const pendingRequests = projectRequests.filter(r => r.status === 'pending').length;
        
        const imageStyle = project.image ? 
            `background-image: url(${project.image}); background-size: cover; background-position: center;` :
            `background: linear-gradient(45deg, #${Math.floor(Math.random()*16777215).toString(16)}, #${Math.floor(Math.random()*16777215).toString(16)});`;
        
        return `
        <div class="project-card fade-in">
            <div class="project-image" style="${imageStyle}">
                <span class="project-category">${project.category}</span>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-meta">
                    <div class="project-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${project.location}</span>
                    </div>
                    <span>${project.duration} يوم</span>
                </div>
                <div class="project-meta">
                    <span>الميزانية</span>
                    <span class="project-price">${project.budget.toLocaleString()} د.ج</span>
                </div>
                ${appData.currentUser.type === 'provider' && appData.currentUser.id === project.providerId ? 
                    `<div style="margin-top: 15px;">
                        <span class="request-status status-pending">${pendingRequests} طلبات جديدة</span>
                    </div>
                    <div style="margin-top: 15px; display: flex; gap: 10px;">
                        <button class="btn btn-warning edit-project-btn" data-project-id="${project.id}" style="flex: 1;">
                            <i class="fas fa-edit"></i> تعديل
                        </button>
                        <button class="btn btn-error delete-project-btn" data-project-id="${project.id}" style="flex: 1;">
                            <i class="fas fa-trash"></i> حذف
                        </button>
                    </div>` : 
                    ''}
            </div>
        </div>
        `;
    }).join('');
    
    // إضافة مستمعي الأحداث لأزرار التعديل والحذف
    document.querySelectorAll('.edit-project-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showEditProjectModal(parseInt(this.dataset.projectId));
        });
    });
    
    document.querySelectorAll('.delete-project-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            showDeleteConfirmation(parseInt(this.dataset.projectId));
        });
    });
}

// تحميل طلبات المستخدم
function loadUserRequests() {
    if (!elements.requestsContainer || !appData.currentUser) return;
    
    let userRequests;
    
    if (appData.currentUser.type === 'client') {
        userRequests = appData.requests.filter(r => r.clientId === appData.currentUser.id);
    } else {
        userRequests = appData.requests.filter(r => r.providerId === appData.currentUser.id);
    }
    
    if (userRequests.length === 0) {
        elements.requestsContainer.innerHTML = `
            <div class="no-projects">
                <i class="fas fa-inbox"></i>
                <h3>لا توجد طلبات</h3>
                <p>${appData.currentUser.type === 'client' ? 'لم تقدم على أي خدمات بعد' : 'لم تتلق أي طلبات بعد'}</p>
            </div>
        `;
        return;
    }
    
    elements.requestsContainer.innerHTML = userRequests.map(request => {
        let statusClass = 'status-pending';
        let statusText = 'قيد الانتظار';
        
        if (request.status === 'accepted') {
            statusClass = 'status-accepted';
            statusText = 'مقبول';
        } else if (request.status === 'rejected') {
            statusClass = 'status-rejected';
            statusText = 'مرفوض';
        }
        
        return `
        <div class="project-card">
            <div class="project-content">
                <h3 class="project-title">${request.projectTitle}</h3>
                <div class="project-meta">
                    <span>${appData.currentUser.type === 'client' ? 'مقدم الخدمة: ' + request.providerName : 'العميل: ' + request.clientName}</span>
                    <span class="request-status ${statusClass}">${statusText}</span>
                </div>
                <p><strong>الرسالة:</strong> ${request.message}</p>
                <div class="project-meta">
                    <span>الميزانية المقترحة: ${request.clientBudget.toLocaleString()} د.ج</span>
                    <span>المدة المقترحة: ${request.clientTimeline} يوم</span>
                </div>
                ${appData.currentUser.type === 'provider' && request.status === 'pending' ? `
                    <div style="margin-top: 15px; display: flex; gap: 10px;">
                        <button class="btn btn-success accept-request" data-request-id="${request.id}">قبول</button>
                        <button class="btn btn-error reject-request" data-request-id="${request.id}">رفض</button>
                    </div>
                ` : ''}
            </div>
        </div>
        `;
    }).join('');
    
    // إضافة مستمعي الأحداث لأزرار القبول والرفض
    document.querySelectorAll('.accept-request').forEach(btn => {
        btn.addEventListener('click', function() {
            updateRequestStatus(parseInt(this.dataset.requestId), 'accepted');
        });
    });
    
    document.querySelectorAll('.reject-request').forEach(btn => {
        btn.addEventListener('click', function() {
            updateRequestStatus(parseInt(this.dataset.requestId), 'rejected');
        });
    });
}

// تحديث حالة الطلب
function updateRequestStatus(requestId, status) {
    const requestIndex = appData.requests.findIndex(r => r.id === requestId);
    if (requestIndex !== -1) {
        appData.requests[requestIndex].status = status;
        localStorage.setItem('benaaRequests', JSON.stringify(appData.requests));
        loadUserRequests();
        updateDashboardStats();
        showMessage(`تم ${status === 'accepted' ? 'قبول' : 'رفض'} الطلب بنجاح`, 'success');
    }
}

// تحديث إحصائيات لوحة التحكم
function updateDashboardStats() {
    if (!appData.currentUser) return;
    
    if (appData.currentUser.type === 'client') {
        const userRequests = appData.requests.filter(r => r.clientId === appData.currentUser.id);
        const acceptedRequests = userRequests.filter(r => r.status === 'accepted');
        
        if (elements.serviceRequests) elements.serviceRequests.textContent = userRequests.length;
        if (elements.activeProjects) elements.activeProjects.textContent = acceptedRequests.length;
        if (elements.completedProjects) elements.completedProjects.textContent = '0';
        if (elements.userRating) elements.userRating.textContent = '4.5';
    } else {
        const userProjects = appData.projects.filter(p => p.providerId === appData.currentUser.id);
        const userRequests = appData.requests.filter(r => r.providerId === appData.currentUser.id);
        const providerRating = calculateProviderRating(appData.currentUser.id);
        
        if (elements.serviceRequests) elements.serviceRequests.textContent = userRequests.length;
        if (elements.activeProjects) elements.activeProjects.textContent = userProjects.length;
        if (elements.completedProjects) elements.completedProjects.textContent = '5';
        if (elements.userRating) elements.userRating.textContent = providerRating.average || '0';
    }
}

// تحديث نموذج الملف الشخصي
function updateProfileForm() {
    if (!appData.currentUser) return;
    
    if (elements.profileName) elements.profileName.value = appData.currentUser.name || '';
    if (elements.profileEmail) elements.profileEmail.value = appData.currentUser.email || '';
    if (elements.profilePhone) elements.profilePhone.value = appData.currentUser.phone || '';
    if (elements.profileLocation) elements.profileLocation.value = appData.currentUser.location || '';
    if (elements.profileBio) elements.profileBio.value = appData.currentUser.bio || '';
    
    // عرض الصورة الشخصية الحالية
    const avatarPreview = document.getElementById('avatarPreview');
    if (avatarPreview) {
        if (appData.currentUser.avatar) {
            avatarPreview.innerHTML = `
                <img src="${appData.currentUser.avatar}" alt="الصورة الشخصية الحالية" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">
            `;
        } else {
            avatarPreview.innerHTML = '<p>لا توجد صورة شخصية</p>';
        }
    }
}

// حفظ الملف الشخصي
function saveProfile() {
    if (!appData.currentUser) return;
    
    appData.currentUser.name = elements.profileName.value;
    appData.currentUser.email = elements.profileEmail.value;
    appData.currentUser.phone = elements.profilePhone.value;
    appData.currentUser.location = elements.profileLocation.value;
    appData.currentUser.bio = elements.profileBio.value;
    
    // حفظ الصورة الشخصية إذا تم تحديدها
    if (appData.tempAvatar) {
        appData.currentUser.avatar = appData.tempAvatar;
        appData.tempAvatar = null;
    }
    
    // تحديث المستخدم في قائمة المستخدمين
    const userIndex = appData.users.findIndex(u => u.id === appData.currentUser.id);
    if (userIndex !== -1) {
        appData.users[userIndex] = { ...appData.currentUser };
        localStorage.setItem('benaaUsers', JSON.stringify(appData.users));
    }
    
    localStorage.setItem('benaaCurrentUser', JSON.stringify(appData.currentUser));
    
    // تحديث واجهة المستخدم
    if (elements.userName) elements.userName.textContent = appData.currentUser.name;
    if (elements.userAvatar) {
        if (appData.currentUser.avatar) {
            elements.userAvatar.style.backgroundImage = `url(${appData.currentUser.avatar})`;
            elements.userAvatar.style.backgroundSize = 'cover';
            elements.userAvatar.textContent = '';
        } else {
            elements.userAvatar.textContent = appData.currentUser.name.charAt(0);
        }
    }
    if (elements.dashboardUserName) elements.dashboardUserName.textContent = appData.currentUser.name;
    
    // إعادة تحميل المشاريع لتحديث اسم البائع
    loadProjects();
    
    showMessage('تم حفظ التغييرات بنجاح!', 'success');
}

// عرض الرسائل
function showMessage(message, type) {
    if (!elements.messageContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    
    elements.messageContainer.appendChild(messageDiv);
    
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

// إعداد تأثيرات التمرير
function setupScrollEffects() {
    // تأثير التمرير على الهيدر
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });
    
    // تفعيل تأثيرات الظهور
    observeElements();
}

// مراقبة العناصر للتأثيرات
function observeElements() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// تشغيل التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', initApp);

// تصدير الدوال للاستخدام العام
window.showModal = showModal;
window.hideModal = hideModal;
window.showEditProjectModal = showEditProjectModal;
window.showDeleteConfirmation = showDeleteConfirmation;
window.showProviderProfile = showProviderProfile;
window.showRateProviderModal = showRateProviderModal;

