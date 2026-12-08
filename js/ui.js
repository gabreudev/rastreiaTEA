/**
 * RastreiaTEA - Interface de Usuário
 * Controle de Telas, Autenticação, Trilha Pedagógica e Avaliações
 * Plataforma Independente RastreiaTEA (Ícones SVG, Sem Emojis)
 */

class CourseUI {
  constructor() {
    this.mainContainer = document.getElementById("main-content-area");
    this.sidebarNav = document.getElementById("sidebar-nav-container");
    this.appSidebar = document.getElementById("app-sidebar");
    this.courseRibbon = document.getElementById("course-info-ribbon");
    this.headerUserPanel = document.getElementById("header-user-panel");
    this.ribbonProgressFill = document.getElementById("ribbon-progress-fill");
    this.ribbonProgressPct = document.getElementById("ribbon-progress-pct");
    this.mobileToggleBtn = document.getElementById("mobile-menu-toggle-btn");
    this.sidebarBackdrop = document.getElementById("sidebar-backdrop");
    this.ribbonHeading = document.getElementById("course-ribbon-heading");
    this.collapsedModules = {};
    this.mchatAnswers = {};
  }

  init() {
    this.mainContainer = document.getElementById("main-content-area");
    this.sidebarNav = document.getElementById("sidebar-nav-container");
    this.appSidebar = document.getElementById("app-sidebar");
    this.courseRibbon = document.getElementById("course-info-ribbon");
    this.headerUserPanel = document.getElementById("header-user-panel");
    this.ribbonProgressFill = document.getElementById("ribbon-progress-fill");
    this.ribbonProgressPct = document.getElementById("ribbon-progress-pct");
    this.mobileToggleBtn = document.getElementById("mobile-menu-toggle-btn");
    this.sidebarBackdrop = document.getElementById("sidebar-backdrop");
    this.ribbonHeading = document.getElementById("course-ribbon-heading");

    if (!this._globalListenersBound) {
      document.addEventListener("click", (e) => {
        const dropdownWrapper = document.getElementById("user-dropdown-wrapper");
        if (dropdownWrapper && !dropdownWrapper.contains(e.target)) {
          this.closeUserDropdown();
        }
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          this.closeUserDropdown();
          this.closeSettingsModal();
          this.closeNeuroplasticityDialog();
          this.closeMobileSidebar();
        }
      });
      this._globalListenersBound = true;
    }

    if (!window.authAndCourseState.isLoggedIn()) {
      this.renderLoginScreen();
    } else {
      this.renderApp();
    }
  }

  toggleMobileSidebar() {
    if (!this.appSidebar) return;
    const isOpen = this.appSidebar.classList.contains("mobile-open");
    if (isOpen) {
      this.closeMobileSidebar();
    } else {
      this.openMobileSidebar();
    }
  }

  openMobileSidebar() {
    if (this.appSidebar) this.appSidebar.classList.add("mobile-open");
    if (this.sidebarBackdrop) this.sidebarBackdrop.classList.add("active");
    document.body.classList.add("sidebar-drawer-active");
  }

  closeMobileSidebar() {
    if (this.appSidebar) this.appSidebar.classList.remove("mobile-open");
    if (this.sidebarBackdrop) this.sidebarBackdrop.classList.remove("active");
    document.body.classList.remove("sidebar-drawer-active");
  }

  renderApp() {
    const user = window.authAndCourseState.getCurrentUser();
    if (!user) {
      this.renderLoginScreen();
      return;
    }

    if (this.appSidebar) this.appSidebar.style.display = "";
    if (this.courseRibbon) this.courseRibbon.style.display = "";
    if (this.mobileToggleBtn) this.mobileToggleBtn.style.display = "";

    this.updateHeaderUser();
    this.updateCourseRibbon();
    this.renderSidebar();

    const currentSub = user.progress.currentSubtopicId || "welcome";
    this.navigateTo(currentSub);
  }

  updateHeaderUser() {
    const user = window.authAndCourseState.getCurrentUser();
    if (!this.headerUserPanel || !user) return;

    this.headerUserPanel.innerHTML = `
      <div class="user-dropdown-wrapper" id="user-dropdown-wrapper">
        <button class="user-session-card" id="user-session-btn" onclick="courseUI.toggleUserDropdown(event)" aria-haspopup="true" aria-expanded="false" title="Opções de Usuário">
          <div class="user-initials-badge">${user.avatarInitials}</div>
          <div class="user-meta-info">
            <span class="user-name-text">${user.name}</span>
            <span class="user-email-text">${user.email}</span>
          </div>
          <span class="user-dropdown-chevron">${SVG_ICONS.chevronDown(14, 'var(--gray-500)')}</span>
        </button>

        <div class="user-dropdown-menu" id="user-dropdown-menu" role="menu" aria-label="Menu do Usuário">
          <div class="dropdown-user-header">
            <div class="user-initials-badge badge-lg">${user.avatarInitials}</div>
            <div class="dropdown-user-details">
              <div class="dropdown-user-name">${user.name}</div>
              <div class="dropdown-user-email">${user.email}</div>
              <div class="dropdown-user-role">Profissional de Saúde (APS)</div>
            </div>
          </div>
          <div class="dropdown-divider"></div>
          <button class="dropdown-item" role="menuitem" onclick="courseUI.openSettingsModal(); courseUI.closeUserDropdown();">
            <span class="dropdown-item-icon">${SVG_ICONS.settings(16, 'var(--brand-primary)')}</span>
            <div class="dropdown-item-content">
              <span class="dropdown-item-title">Configurações</span>
              <span class="dropdown-item-desc">Preferências da conta</span>
            </div>
            <span class="badge-tag">Em breve</span>
          </button>
          <div class="dropdown-divider"></div>
          <button class="dropdown-item dropdown-item-danger" role="menuitem" onclick="courseUI.closeUserDropdown(); courseUI.handleLogout();">
            <span class="dropdown-item-icon">${SVG_ICONS.logOut(16, 'var(--brand-danger)')}</span>
            <div class="dropdown-item-content">
              <span class="dropdown-item-title">Sair da Plataforma</span>
            </div>
          </button>
        </div>
      </div>
    `;
  }

  updateCourseRibbon(viewId) {
    const progress = window.authAndCourseState.getOverallProgress();
    if (this.ribbonProgressFill) this.ribbonProgressFill.style.width = `${progress}%`;
    if (this.ribbonProgressPct) this.ribbonProgressPct.textContent = `${progress}%`;

    const headingEl = this.ribbonHeading || document.getElementById("course-ribbon-heading");
    if (headingEl) {
      const user = window.authAndCourseState.getCurrentUser();
      const activeView = viewId || (user && user.progress.currentSubtopicId) || "welcome";
      const found = window.authAndCourseState.findSubtopic(activeView);
      if (found && found.module) {
        headingEl.textContent = found.module.title;
      } else if (activeView === "pretest") {
        headingEl.textContent = "Diagnóstico Inicial — Avaliação Prévia do Curso";
      } else if (activeView === "posttest") {
        headingEl.textContent = "Avaliação Final — Pós-Teste e Evolução do Aluno";
      } else {
        headingEl.textContent = "RastreiaTEA — Trilha Formativa (Módulos I a IV)";
      }
    }
  }

  // --------------------------------------------------------------------------
  // 1. Tela de Login e Cadastro
  // --------------------------------------------------------------------------
  renderLoginScreen(activeTab = "login") {
    if (this.appSidebar) this.appSidebar.style.display = "none";
    if (this.courseRibbon) this.courseRibbon.style.display = "none";
    if (this.mobileToggleBtn) this.mobileToggleBtn.style.display = "none";
    this.closeMobileSidebar();
    if (this.headerUserPanel) {
      this.headerUserPanel.innerHTML = `
        <span class="auth-header-tag" style="font-size:0.8rem; color:var(--gray-600); font-weight:600;">
          Plataforma de Capacitação
        </span>
      `;
    }

    this.mainContainer.innerHTML = `
      <div class="auth-overlay-container">
        <div class="auth-card">
          <div class="auth-card-header">
            <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.1em; color:#93c5fd; font-weight:700; margin-bottom:0.25rem;">
              Plataforma RastreiaTEA
            </div>
            <h2 class="auth-header-title">Acesso ao Curso RastreiaTEA</h2>
            <p class="auth-header-subtitle">Vigilância do Desenvolvimento Infantil e Rastreio do TEA na APS</p>
          </div>

          <div class="auth-nav-tabs">
            <button class="auth-tab-btn ${activeTab === 'login' ? 'active' : ''}" onclick="courseUI.renderLoginScreen('login')">
              Entrar na Conta
            </button>
            <button class="auth-tab-btn ${activeTab === 'register' ? 'active' : ''}" onclick="courseUI.renderLoginScreen('register')">
              Criar Nova Conta
            </button>
          </div>

          <div class="auth-form-body">
            ${activeTab === 'login' ? this.getLoginFormHtml() : this.getRegisterFormHtml()}
          </div>
        </div>
      </div>
    `;
  }

  getLoginFormHtml() {
    return `
      <form onsubmit="courseUI.handleLoginSubmit(event)">
        <div class="form-group">
          <label class="form-label" for="auth-identifier">E-mail ou Usuário:</label>
          <input type="text" id="auth-identifier" class="form-input" placeholder="Ex: Maisa@rastreiatea.com" required value="Maisa@rastreiatea.com">
        </div>

        <div class="form-group">
          <label class="form-label" for="auth-password">Senha:</label>
          <input type="password" id="auth-password" class="form-input" placeholder="Digite sua senha" required value="123">
        </div>

        <button type="submit" class="btn-action btn-action-primary" style="width:100%; padding:0.75rem; font-size:0.95rem; margin-top:0.5rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
          <span>Entrar no Curso</span>
          ${SVG_ICONS.arrowRight(14)}
        </button>
      </form>

      <div class="demo-credentials-box">
        <strong>Acesso Rápido para Demonstração:</strong>
        <div class="demo-btn-row">
          <button type="button" class="demo-account-chip" onclick="courseUI.handleQuickLogin('Maisa@rastreiatea.com')">
            ${SVG_ICONS.user(12)} Maisa Lima
          </button>
          <button type="button" class="demo-account-chip" onclick="courseUI.handleQuickLogin('carlos@rastreiatea.com')">
            ${SVG_ICONS.user(12)} Dr. Carlos Fagundes
          </button>
        </div>
        <div style="font-size:0.72rem; color:var(--gray-500); margin-top:0.4rem;">
          Cada usuário possui seu próprio progresso, respostas do questionário inicial e tentativas salvas individualmente.
        </div>
      </div>
    `;
  }

  getRegisterFormHtml() {
    return `
      <form onsubmit="courseUI.handleRegisterSubmit(event)">
        <div class="form-group">
          <label class="form-label" for="reg-name">Nome Completo:</label>
          <input type="text" id="reg-name" class="form-input" placeholder="Ex: Maria Clara dos Santos" required>
        </div>

        <div class="form-group">
          <label class="form-label" for="reg-email">E-mail:</label>
          <input type="email" id="reg-email" class="form-input" placeholder="seuemail@exemplo.com" required>
        </div>

        <div class="form-group">
          <label class="form-label" for="reg-password">Senha de Acesso:</label>
          <input type="password" id="reg-password" class="form-input" placeholder="Crie uma senha" required value="123">
        </div>

        <button type="submit" class="btn-action btn-action-primary" style="width:100%; padding:0.75rem; font-size:0.95rem; margin-top:0.5rem; display:flex; align-items:center; justify-content:center; gap:0.5rem;">
          <span>Criar Conta e Acessar</span>
          ${SVG_ICONS.arrowRight(14)}
        </button>
      </form>
    `;
  }

  handleLoginSubmit(e) {
    e.preventDefault();
    const id = document.getElementById("auth-identifier").value;
    const pass = document.getElementById("auth-password").value;

    const res = window.authAndCourseState.login(id, pass);
    if (res.success) {
      this.showToast(`Autenticado com sucesso como ${res.user.name}.`, "success");
      this.renderApp();
    } else {
      this.showToast(res.message, "warning");
    }
  }

  handleQuickLogin(email) {
    const res = window.authAndCourseState.login(email, "123");
    if (res.success) {
      this.showToast(`Sessão iniciada como ${res.user.name}.`, "success");
      this.renderApp();
    }
  }

  handleRegisterSubmit(e) {
    e.preventDefault();
    const data = {
      name: document.getElementById("reg-name").value,
      email: document.getElementById("reg-email").value,
      password: document.getElementById("reg-password") ? document.getElementById("reg-password").value : "123"
    };

    const res = window.authAndCourseState.register(data);
    if (res.success) {
      this.showToast(`Cadastro realizado com sucesso! Bem-vindo(a), ${res.user.name}.`, "success");
      this.renderApp();
    } else {
      this.showToast(res.message, "warning");
    }
  }

  handleLogout() {
    this.closeUserDropdown();
    this.closeMobileSidebar();
    this.closeSettingsModal();
    window.authAndCourseState.logout();
    this.showToast("Sessão encerrada com sucesso.", "info");
    this.renderLoginScreen();
  }

  // --------------------------------------------------------------------------
  // 2. Navegação Lateral (Trilha de Aprendizagem - Módulos I a IV)
  // --------------------------------------------------------------------------
  toggleModuleCollapse(moduleNumber) {
    this.collapsedModules[moduleNumber] = !this.collapsedModules[moduleNumber];
    this.renderSidebar();
  }

  renderSidebar() {
    if (!this.sidebarNav) return;
    const user = window.authAndCourseState.getCurrentUser();
    if (!user) return;

    const currentSubId = user.progress.currentSubtopicId;

    let html = `
      <div class="sidebar-header-box">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div class="sidebar-heading">Menu do Curso</div>
          <button class="sidebar-mobile-close-btn" onclick="courseUI.closeMobileSidebar()" aria-label="Fechar Menu" title="Fechar Menu">
            ${SVG_ICONS.cross(16, 'var(--gray-600)')}
          </button>
        </div>
        <div class="sidebar-subheading">Trilha Pedagógica RastreiaTEA</div>
      </div>

      <div class="sidebar-nav-list">
        <!-- Apresentação do Curso -->
        <div class="nav-item ${currentSubId === 'welcome' ? 'active' : ''}" onclick="courseUI.navigateTo('welcome')">
          <div class="nav-item-index">${SVG_ICONS.book(13)}</div>
          <div class="nav-item-body">
            <div class="nav-item-label">
              <span>Apresentação do Curso</span>
            </div>
          </div>
        </div>

        <!-- Etapa 0: Diagnóstico Inicial -->
        <div class="nav-module-divider">
          <span>Diagnóstico Inicial</span>
          ${user.progress.preTest.completed ? `<span style="color:var(--brand-secondary); font-weight:700; display:flex; align-items:center; gap:0.25rem;">${SVG_ICONS.check(12, 'var(--brand-secondary)')}</span>` : ''}
        </div>

        <div class="nav-item ${currentSubId === 'pretest' ? 'active' : ''} ${user.progress.preTest.completed ? 'completed' : ''}" onclick="courseUI.navigateTo('pretest')">
          <div class="nav-item-index">${user.progress.preTest.completed ? SVG_ICONS.check(13, 'var(--white)') : '1'}</div>
          <div class="nav-item-body">
            <div class="nav-item-label">
              <span>Questionário Diagnóstico</span>
            </div>
            <div style="font-size:0.7rem; color:var(--gray-500);">
              ${user.progress.preTest.completed ? '5 questões (Registrado)' : '5 questões (Pré-teste)'}
            </div>
          </div>
        </div>
    `;

    // Módulos I, II, III e IV
    COURSE_DATA.modules.forEach((mod) => {
      const modUnlocked = window.authAndCourseState.isModuleUnlocked(mod.number);
      const quizState = window.authAndCourseState.getModuleQuizState(mod.number);
      const modPassed = !!(quizState && quizState.passed);
      const containsCurrent = mod.subtopics.some(s => s.id === currentSubId);

      // Por padrão, recolhe módulos ainda bloqueados (a menos que o usuário expanda manualmente)
      const isCollapsed = this.collapsedModules[mod.number] !== undefined
        ? this.collapsedModules[mod.number] && !containsCurrent
        : (!modUnlocked && !containsCurrent);

      html += `
        <div class="nav-module-divider nav-module-toggle ${isCollapsed ? 'collapsed' : ''}" onclick="courseUI.toggleModuleCollapse(${mod.number})" title="Expandir/Recolher ${mod.title.split(':')[0]}">
          <span style="display:flex; align-items:center; gap:0.35rem;">
            ${mod.title.split(':')[0]}
          </span>
          <span style="display:flex; align-items:center; gap:0.3rem;">
            ${modPassed ? `<span style="color:var(--brand-secondary); font-weight:700; display:inline-flex; align-items:center;">${SVG_ICONS.check(12, 'var(--brand-secondary)')}</span>` : !modUnlocked ? SVG_ICONS.lock(11, 'var(--gray-400)') : ''}
            <span class="module-chevron">${SVG_ICONS.chevronDown(12, 'var(--gray-500)')}</span>
          </span>
        </div>
      `;

      if (!isCollapsed) {
        mod.subtopics.forEach((sub, idx) => {
          const subState = user.progress.subtopics[sub.id] || { unlocked: false, completed: false };
          const isActive = currentSubId === sub.id;
          const isFirstOfMod = idx === 0;
          const isLocked = !modUnlocked ? true : (!isFirstOfMod && !subState.unlocked);
          const lockMsg = !modUnlocked
            ? (mod.number === 1
              ? 'Conclua o Questionário Diagnóstico Inicial para liberar o Módulo I.'
              : `Obtenha ao menos 70% na avaliação do Módulo ${mod.number - 1} para desbloquear este módulo.`)
            : 'Conclua os subtópicos anteriores para desbloquear.';

          html += `
            <div class="nav-item ${isActive ? 'active' : ''} ${subState.completed ? 'completed' : ''} ${isLocked ? 'locked' : ''}"
                 onclick="${isLocked ? `courseUI.showToast('${lockMsg}', 'warning')` : `courseUI.navigateTo('${sub.id}')`}">
              <div class="nav-item-index">${subState.completed ? SVG_ICONS.check(13, 'var(--white)') : isLocked ? SVG_ICONS.lock(11) : (idx + 1)}</div>
              <div class="nav-item-body">
                <div class="nav-item-label">
                  <span>${sub.title}</span>
                </div>
                <div style="display:flex; align-items:center; justify-content:space-between; margin-top:0.15rem;">
                  <span style="font-size:0.68rem; color:var(--gray-500); display:inline-flex; align-items:center; gap:0.25rem;">${SVG_ICONS.clock(11)} ${sub.duration}</span>
                </div>
              </div>
            </div>
          `;
        });
      }
    });

    // Pós-teste & Evolução
    const postTestUnlocked = window.authAndCourseState.isPostTestUnlocked();
    html += `
      <div class="nav-module-divider">
        <span>Avaliação Final</span>
        ${user.progress.postTest.completed ? `<span style="color:var(--brand-secondary); font-weight:700; display:flex; align-items:center; gap:0.25rem;">${SVG_ICONS.check(12, 'var(--brand-secondary)')} Concluído</span>` : ''}
      </div>

      <div class="nav-item ${currentSubId === 'posttest' ? 'active' : ''} ${user.progress.postTest.completed ? 'completed' : ''} ${!postTestUnlocked ? 'locked' : ''}"
           onclick="${!postTestUnlocked ? `courseUI.showToast('Conclua os Módulos I a IV (mínimo 70% nas avaliações) para desbloquear o Pós-Teste.', 'warning')` : `courseUI.navigateTo('posttest')`}">
        <div class="nav-item-index">${user.progress.postTest.completed ? SVG_ICONS.check(13, 'var(--white)') : !postTestUnlocked ? SVG_ICONS.lock(11) : SVG_ICONS.award(13)}</div>
        <div class="nav-item-body">
          <div class="nav-item-label">
            <span>Pós-Teste & Evolução do Aluno</span>
          </div>
          <div style="font-size:0.7rem; color:var(--gray-500);">Comparativo Antes vs Depois</div>
        </div>
      </div>
    `;

    this.sidebarNav.innerHTML = html;
  }

  // Navegação
  navigateTo(viewId) {
    this.closeMobileSidebar();
    const user = window.authAndCourseState.getCurrentUser();
    if (!user) return;

    user.progress.currentSubtopicId = viewId;
    window.authAndCourseState.saveProgress();

    this.renderSidebar();
    this.updateCourseRibbon(viewId);
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (viewId === "welcome") {
      this.renderWelcome();
    } else if (viewId === "pretest") {
      this.renderPreTest();
    } else if (viewId === "posttest") {
      this.renderPostTest();
    } else {
      const found = window.authAndCourseState.findSubtopic(viewId);
      if (found && found.subtopic.isAssessment) {
        this.renderModuleQuiz(found.module.number);
      } else {
        this.renderSubtopicContent(viewId);
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3. Apresentação do Curso RastreiaTEA
  // --------------------------------------------------------------------------
  renderWelcome() {
    const user = window.authAndCourseState.getCurrentUser();
    const preTestDone = user.progress.preTest.completed;

    this.mainContainer.innerHTML = `
      <div class="content-box-max">
        <div class="subtopic-academic-header">
          <div class="subtopic-breadcrumb">
            <span>RastreiaTEA</span> / <span>Apresentação</span>
          </div>
          <h1 class="subtopic-title-h1">RastreiaTEA: Vigilância do Desenvolvimento Infantil na Atenção Primária</h1>
          <p class="subtopic-objective">
            Capacitação didática voltada para a qualificação profissional de médicos, enfermeiros e equipes de saúde no acompanhamento do neurodesenvolvimento e rastreio precoce do TEA.
          </p>
        </div>

        <table class="table-content">
          <thead>
            <tr>
              <th colspan="2">Informações Gerais do Curso</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="width:28%; font-weight:700; color:var(--brand-primary);">Público-Alvo:</td>
              <td>Profissionais de Saúde, Médicos, Enfermeiros, Terapeutas e Educadores.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Estrutura Curricular:</td>
              <td><strong>4 Módulos Formativos</strong> (Vigilância na APS, Compreendendo o TEA, Rastreamento e Triagem M-CHAT-R/F, e Caso Clínico Prático), além de Pré-Teste e Pós-Teste.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Critério de Aprovação:</td>
              <td>
                Aproveitamento mínimo de <strong>70%</strong> nos questionários avaliativos ao final de cada módulo.
              </td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Metodologia Didática:</td>
              <td>
                Questionário diagnóstico prévio, videoaulas integradas, simulador prático do M-CHAT-R, estudo de caso clínico realístico e pós-teste comparativo de evolução.
              </td>
            </tr>
          </tbody>
        </table>

        <h3 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin:1.75rem 0 0.75rem 0;">
          Módulos da Trilha Formativa
        </h3>
        <div class="modules-overview-grid">
          ${COURSE_DATA.modules.map(m => {
            const unlocked = window.authAndCourseState.isModuleUnlocked(m.number);
            const qState = window.authAndCourseState.getModuleQuizState(m.number);
            const passed = !!(qState && qState.passed);
            const statusText = passed ? 'Concluído' : unlocked ? 'Disponível' : 'Bloqueado';
            const statusCls = passed ? 'status-done' : unlocked ? 'status-open' : 'status-locked';
            return `
              <div class="module-overview-card">
                <div class="module-overview-top">
                  <span class="module-num-tag">Módulo ${m.number}</span>
                  <span class="module-status-pill ${statusCls}">${statusText}</span>
                </div>
                <h4>${m.title.split(': ')[1] || m.title}</h4>
                <p>${m.description}</p>
                <div class="module-overview-meta">
                  <span>${m.subtopics.length} etapas</span>
                  ${unlocked ? `<button type="button" class="btn-link-inline" onclick="courseUI.navigateTo('${m.subtopics[0].id}')">Acessar módulo →</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Como Funciona o Curso</span>
          </div>
          <p>
            Olá, <strong>${user.name}</strong>! Seja bem-vindo(a) ao curso RastreiaTEA. Os anos iniciais da infância são determinantes para assegurar o pleno crescimento e desenvolvimento da criança, de modo a garantir que tenham uma vida mais saudável e todos os seus direitos assegurados.
          </p>
          <p style="margin-top:0.5rem;">
            O curso inicia com um <strong>Questionário Diagnóstico</strong> para averiguar o saber-fazer inicial antes do acesso ao material didático. 
            Ao enviar, você saberá <strong>quantas e quais questões acertou</strong>, guardando a revelação das respostas corretas para a avaliação comparativa no Pós-Teste!
          </p>
        </div>

        <div class="action-callout-card">
          <div>
            <span style="font-size:0.85rem; color:var(--gray-600); display:block;">Primeira Etapa</span>
            <strong style="color:var(--brand-primary); font-size:1.05rem;">Questionário Diagnóstico Inicial</strong>
          </div>
          <button class="btn-action btn-action-primary" onclick="courseUI.navigateTo('pretest')" style="display:flex; align-items:center; gap:0.5rem;">
            <span>${preTestDone ? 'Verificar Status do Questionário' : 'Começar Questionário Diagnóstico'}</span>
            ${SVG_ICONS.arrowRight(14)}
          </button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 4. Questionário Diagnóstico Inicial (Pré-Teste)
  // --------------------------------------------------------------------------
  renderPreTest() {
    const preTestData = COURSE_DATA.preTest;
    const user = window.authAndCourseState.getCurrentUser();
    const state = user.progress.preTest;

    let html = `
      <div class="content-box-max">
        <div class="subtopic-academic-header">
          <div class="subtopic-breadcrumb">
            <span>RastreiaTEA</span> / <span>Diagnóstico Inicial</span>
          </div>
          <h1 class="subtopic-title-h1">${preTestData.title}</h1>
          <p class="subtopic-objective">${preTestData.subtitle}</p>
        </div>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Sobre a Avaliação Diagnóstica</span>
          </div>
          <p>
            As respostas servem como parâmetro inicial do seu conhecimento prévio. 
            Ao enviar, você verá <strong>quantas e quais questões acertou</strong>, mas <strong>sem a revelação da resposta correta das que errou</strong>, para que possa assimilar os conteúdos nos módulos e reavaliar seu aprendizado no Pós-Teste final.
          </p>
        </div>
    `;

    if (state.completed) {
      const pct = Math.round((state.score / preTestData.questions.length) * 100);

      html += `
        <div class="eval-result-banner ${pct >= 70 ? 'passed' : 'failed'}" style="margin-bottom:2rem;">
          <div class="eval-score-box">
            <span class="eval-score-pct">${pct}%</span>
            <span class="eval-score-sub">${state.score} de ${preTestData.questions.length} Acertos</span>
          </div>
          <div class="eval-result-details">
            <h4>Diagnóstico Inicial Registrado com Sucesso!</h4>
            <p>
              Você acertou <strong>${state.score} de ${preTestData.questions.length} questões (${pct}%)</strong>.
            </p>
            <p style="font-size:0.85rem; color:var(--gray-600); margin-top:0.35rem;">
              Abaixo você confere quais questões acertou. A resposta correta das que você errou não é exibida agora para que você possa aprender ao longo das aulas e refazer a avaliação no Pós-Teste!
            </p>
            <div style="margin-top:1.25rem;">
              <button class="btn-action btn-action-primary" onclick="courseUI.navigateTo('sub-1-1')" style="display:inline-flex; align-items:center; gap:0.5rem; font-size:0.95rem; padding:0.65rem 1.25rem;">
                <span>Continuar para o Subtópico 1.1: Importância dos Primeiros Anos</span>
                ${SVG_ICONS.arrowRight(14)}
              </button>
            </div>
          </div>
        </div>

        <h3 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin-bottom:1rem;">
          Desempenho por Questão
        </h3>

        <div class="quiz-container">
      `;

      preTestData.questions.forEach((q) => {
        const userAnswer = state.answers ? state.answers[q.id] : null;
        const isCorrect = userAnswer === q.correctAnswer;
        const userSelectedOption = q.options.find(opt => opt.value === userAnswer);

        html += `
          <div class="question-card" style="border-left: 4px solid ${isCorrect ? '#166534' : 'var(--brand-danger)'}; margin-bottom:1.25rem;">
            <div class="question-top-bar">
              <span class="question-seq-badge">Questão ${q.number} de ${preTestData.questions.length}</span>
              <span style="font-size:0.82rem; font-weight:700; color:${isCorrect ? '#166534' : 'var(--brand-danger)'}; display:flex; align-items:center; gap:0.35rem;">
                ${isCorrect ? `${SVG_ICONS.check(13, '#166534')} Você Acertou` : `${SVG_ICONS.cross(13, 'var(--brand-danger)')} Você Errou`}
              </span>
            </div>

            <div class="question-statement-text">${q.statement}</div>

            <div style="margin-top:1rem; padding:0.85rem 1rem; background:${isCorrect ? 'var(--brand-success-light)' : 'var(--brand-danger-light)'}; border-radius:var(--border-radius-sm); font-size:0.88rem; color:${isCorrect ? '#166534' : '#991b1b'};">
              <strong>Sua resposta:</strong> ${userSelectedOption ? userSelectedOption.label : 'Não respondida'} 
              — <em>${isCorrect ? 'Correta' : 'Incorreta'}</em>
            </div>

            ${!isCorrect ? `
              <div style="margin-top:0.65rem; font-size:0.8rem; color:var(--gray-600); font-style:italic;">
                * A resposta correta desta questão será apresentada apenas no Pós-Teste ao final do curso.
              </div>
            ` : ''}
          </div>
        `;
      });

      html += `
          <div class="quiz-action-bar" style="justify-content:flex-end;">
            <button class="btn-action btn-action-primary" onclick="courseUI.navigateTo('sub-1-1')" style="display:inline-flex; align-items:center; gap:0.5rem; font-size:0.95rem; padding:0.65rem 1.25rem;">
              <span>Continuar para o Subtópico 1.1: Importância dos Primeiros Anos</span>
              ${SVG_ICONS.arrowRight(14)}
            </button>
          </div>
        </div>
      `;
    } else {
      html += `
        <form class="quiz-container" novalidate onsubmit="courseUI.handlePreTestSubmit(event)">
      `;

      preTestData.questions.forEach((q) => {
        html += `
          <div class="question-card" id="pre-q-${q.id}">
            <div class="question-top-bar">
              <span class="question-seq-badge">Questão ${q.number} de ${preTestData.questions.length}</span>
              <span style="font-size:0.72rem; color:var(--gray-500); text-transform:uppercase; font-weight:600;">Diagnóstico Inicial</span>
            </div>
            <div class="question-statement-text">${q.statement}</div>
            <div class="options-list">
        `;

        q.options.forEach((opt) => {
          html += `
            <label class="option-label" onclick="courseUI.handleSelectOption(this, event)">
              <input type="radio" name="${q.id}" value="${opt.value}" style="position:absolute; opacity:0; width:0; height:0; pointer-events:none;">
              <div class="radio-bullet"></div>
              <div class="option-content">${opt.label}</div>
            </label>
          `;
        });

        html += `</div></div>`;
      });

      html += `
          <div class="quiz-action-bar">
            <span style="font-size:0.8rem; color:var(--gray-500);">Todas as 5 questões são obrigatórias para o diagnóstico.</span>
            <button type="submit" class="btn-action btn-action-primary" style="display:flex; align-items:center; gap:0.5rem;">
              <span>Salvar Respostas e Iniciar Módulo I</span>
              ${SVG_ICONS.arrowRight(14)}
            </button>
          </div>
        </form>
      `;
    }

    html += `</div>`;
    this.mainContainer.innerHTML = html;
  }

  handleSelectOption(labelEl, event) {
    if (event && event.target && event.target.tagName === 'INPUT') {
      return;
    }
    const parentList = labelEl.closest(".options-list");
    if (!parentList) return;
    parentList.querySelectorAll(".option-label").forEach(l => l.classList.remove("selected"));
    labelEl.classList.add("selected");
    const radio = labelEl.querySelector("input[type='radio']");
    if (radio) {
      radio.checked = true;
    }
  }

  handlePreTestSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const answers = {};

    const questions = COURSE_DATA.preTest.questions;
    let firstMissing = null;

    questions.forEach(q => {
      const val = formData.get(q.id);
      if (!val) {
        if (!firstMissing) firstMissing = q;
      } else {
        answers[q.id] = val;
      }
    });

    if (firstMissing) {
      this.showToast(`Por favor, responda à Questão ${firstMissing.number} antes de continuar.`, "warning");
      const card = document.getElementById(`pre-q-${firstMissing.id}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.transition = "box-shadow 0.3s";
        card.style.boxShadow = "0 0 0 3px var(--brand-accent)";
        setTimeout(() => { if (card) card.style.boxShadow = "none"; }, 2500);
      }
      return;
    }

    window.authAndCourseState.submitPreTest(answers);
    this.showToast("Diagnóstico inicial salvo com sucesso!", "success");
    this.renderSidebar();
    this.updateCourseRibbon();
    this.renderPreTest();
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // --------------------------------------------------------------------------
  // 5. Renderização dos Subtópicos dos Módulos I, II, III e IV
  // --------------------------------------------------------------------------
  renderSubtopicContent(subtopicId) {
    const found = window.authAndCourseState.findSubtopic(subtopicId);
    if (!found) return;
    const { module: mod, subtopic } = found;

    let html = `
      <div class="content-box-max">
        <div class="subtopic-academic-header">
          <div class="subtopic-breadcrumb">
            <span>RastreiaTEA</span> / <span>${mod.title.split(':')[0]}</span> / <span>Subtópico ${subtopic.number}</span>
          </div>
          <h1 class="subtopic-title-h1">${subtopic.title}</h1>
          <p class="subtopic-objective">${subtopic.summary}</p>
        </div>
    `;

    if (subtopicId === "sub-1-1") html += this.getSubtopic1Content();
    else if (subtopicId === "sub-1-2") html += this.getSubtopic2Content();
    else if (subtopicId === "sub-1-3") html += this.getSubtopic3Content();
    else if (subtopicId === "sub-1-4") html += this.getSubtopic4Content();
    else if (subtopicId === "sub-1-5") html += this.getSubtopic5Content();
    else if (window.MODULE_CONTENT_RENDERERS && window.MODULE_CONTENT_RENDERERS[subtopicId]) {
      html += window.MODULE_CONTENT_RENDERERS[subtopicId]();
    }

    // Vídeos do YouTube Obrigatórios
    if (subtopic.hasVideo && subtopic.videoIds) {
      html += `
        <div class="academic-section">
          <h3>Vídeos Complementares do Subtópico</h3>
          <p style="font-size:0.9rem; color:var(--gray-600);">
            Para liberar o avanço para o próximo subtópico, é necessário pelo menos abrir o vídeo.
          </p>
      `;

      subtopic.videoIds.forEach(vidId => {
        html += this.renderVideoCard(vidId, subtopicId);
      });

      html += `</div>`;
    }

    html += this.renderSubtopicFooter(subtopic, mod);

    html += `</div>`;
    this.mainContainer.innerHTML = html;

    if (subtopicId === "sub-3-2") {
      this.mchatAnswers = {};
    }
  }

  // Subtópico 1.1
  getSubtopic1Content() {
    return `
      <div class="academic-section">
        <h3>1. Legislação e Proteção aos Primeiros Anos de Vida</h3>
        <p>
          Segundo a Constituição Federal (1988), em seu artigo 227, regulamentado pelo Estatuto da Criança e do Adolescente (1990), ambos reconhecem a criança e o adolescente como sujeitos de direitos, que devem ter asseguradas condições de desenvolvimento pleno e proteção integral da família, do Estado e da sociedade.
        </p>
        <p>
          Sendo assim, todos nós temos uma parcela de responsabilidade, sendo acentuada pelo fato de sermos profissionais de saúde e estarmos em contato direto com elas!
        </p>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:30%;">Marco Legal</th>
              <th>Reconhecimento e Impacto no Desenvolvimento</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Constituição Federal (1988)<br><small>Artigo 227</small></td>
              <td>Prioridade absoluta da criança como sujeito de direitos com proteção integral garantida.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Estatuto da Criança (1990)<br><small>Lei nº 8.069</small></td>
              <td>Regulamenta os direitos à vida, à saúde, ao aleitamento materno e à puericultura contínua.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Marco Legal da 1ª Infância<br><small>Lei nº 13.257/2016</small></td>
              <td>Reconhece o dever do Estado de formular políticas públicas voltadas para crianças de até 6 anos.</td>
            </tr>
          </tbody>
        </table>

        <div class="box-instrucional box-pratica-clinica">
          <div class="box-instrucional-header">
            ${SVG_ICONS.stethoscope(16, 'var(--brand-secondary-dark)')}
            <span>Como estas políticas impactam no desenvolvimento infantil?</span>
          </div>
          <p>
            Ao assegurar um desenvolvimento infantil adequado desde a tenra infância, estamos ajudando a romper as desigualdades sociais, o ciclo da pobreza, bem como combatemos diversas formas de violência e construímos uma sociedade mais saudável.
          </p>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Primeira Infância e Plasticidade Cerebral</h3>
        <p>
          <strong>Primeira Infância = vai da concepção aos primeiros seis anos de vida da criança</strong>. 
          Nesta fase acontecem vários eventos cruciais, como o amadurecimento do cérebro, aquisição de movimentos, desenvolvimento da capacidade de aprendizado, bem como a iniciação social e afetiva.
        </p>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Como a Intervenção Precoce Age no Cérebro?</span>
          </div>
          <p>
            É simples! Se tiver uma estimulação adequada nesta primeira infância, isto irá favorecer a reorganização das conexões neurais. Ou seja, o cérebro descobrirá novas rotas de aprendizado, a fim de compensar possíveis dificuldades apresentadas em algumas áreas do processamento.
          </p>
        </div>

        <!-- Diagrama dos Domínios da Atenção Integral -->
        <div class="diagram-scientific-card">
          <div class="diagram-scientific-header">
            <h4>Domínios da Atenção Integral à Criança</h4>
            <span>Necessários para que as crianças alcancem todo o seu potencial de desenvolvimento</span>
          </div>

          <div class="diagram-split-layout">
            <div class="diagram-figure-box">
              <img src="assets/images/dominios-atencao-integral.png" alt="Domínios da Atenção Integral">
              <div class="diagram-caption">Figura: Domínios da Atenção Integral para o pleno desenvolvimento.</div>
            </div>

            <div class="domain-academic-list">
              <div class="domain-academic-item">
                <strong>Saúde</strong>
                <p>Consultas de rotina de puericultura, vacinas em dia e cuidados preventivos contínuos.</p>
              </div>
              <div class="domain-academic-item">
                <strong>Nutrição</strong>
                <p>Aleitamento materno continuado até os 2 anos ou mais e introdução alimentar adequada.</p>
              </div>
              <div class="domain-academic-item">
                <strong>Cuidados Responsivos</strong>
                <p>Interações sintonizadas, escuta atenta, afeto e reciprocidade nas brincadeiras.</p>
              </div>
              <div class="domain-academic-item">
                <strong>Segurança e Proteção</strong>
                <p>Ambiente acolhedor, proteção contra negligência e prevenção de acidentes.</p>
              </div>
              <div class="domain-academic-item">
                <strong>Aprendizagem Precoce</strong>
                <p>Estímulos positivos diários, brincar e exploração do ambiente.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Não Espere Fechar Diagnóstico para Estimular</span>
          </div>
          <p>
            Se você identificou algum atraso no desenvolvimento da criança, oriente e encaminhe para iniciar os estímulos o mais precoce possível. <strong>Não espere fechar um diagnóstico</strong>: os estímulos podem ir acontecendo paralelamente, pois desta forma a criança pode usufruir da plasticidade neural inerente desta fase, antes que ocorra a poda sináptica e haja redução da flexibilidade cerebral.
          </p>
        </div>
      </div>
    `;
  }

  // Subtópico 1.2
  getSubtopic2Content() {
    return `
      <div class="academic-section">
        <h3>1. Marcos do Desenvolvimento Infantil</h3>
        <p>
          Para que uma criança tenha um pleno desenvolvimento infantil, várias dimensões da vida dela precisam ser construídas e integradas: desenvolvimento físico, cognitivo, linguagem e socioemocional. E se uma destas áreas for comprometida, todo o processo pode sofrer alterações.
        </p>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>A Brincadeira de "Esconde-Achou" (6 a 9 meses)</span>
          </div>
          <p>
            O brincar de "esconde-achou" é um marco que deve ser alcançado entre o sexto e nono mês de vida. É uma brincadeira simples, mas que estimula a motricidade, a linguagem, as relações sociais e permite que a criança aprenda a <strong>permanência do objeto</strong>: compreender que pessoas e objetos continuam existindo mesmo quando ela não os vê.
          </p>
        </div>

        <!-- Seletor de Marcos por Faixa Etária -->
        <div class="milestone-browser-card">
          <h4 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin-bottom:0.75rem;">
            Marcos Esperados e Orientações aos Pais por Faixa Etária
          </h4>
          <p style="font-size:0.85rem; color:var(--gray-600); margin-bottom:1.25rem;">
            Clique nas faixas etárias para revisar as ações esperadas e como orientar os pais:
          </p>

          <div class="age-tabs-container">
            ${COURSE_DATA.milestones.map((m, idx) => `
              <button class="age-tab-btn ${idx === 0 ? 'active' : ''}" onclick="courseUI.handleSelectAgeTab(${idx})">
                ${m.ageGroup}
              </button>
            `).join('')}
          </div>

          <div id="age-tab-content-area">
            ${this.getMilestoneContentHtml(COURSE_DATA.milestones[0])}
          </div>
        </div>
      </div>
    `;
  }

  getMilestoneContentHtml(data) {
    if (!data) return '';
    return `
      <div style="background:#ffffff; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); padding:1.25rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem; border-bottom:1px solid var(--gray-200); padding-bottom:0.5rem; flex-wrap:wrap; gap:0.5rem;">
          <strong style="font-size:1.1rem; color:var(--brand-primary-dark);">${data.ageGroup}</strong>
          <span style="font-size:0.78rem; font-weight:700; color:#166534; background:var(--brand-success-light); padding:0.2rem 0.6rem; border-radius:3px;">${data.tag}</span>
        </div>

        <div class="milestone-detail-view">
          <div class="milestone-column">
            <h5>Ações Esperadas da Criança</h5>
            <p style="font-size:0.88rem; color:var(--gray-800); line-height:1.6;">${data.expectedActions}</p>
          </div>

          <div class="milestone-column">
            <h5>Como Orientar os Pais a Estimular</h5>
            <ul>
              ${data.parentTips.map(t => `<li>${t}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="box-instrucional box-atencao" style="margin:1rem 0 0 0;">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Alerta Importante</span>
          </div>
          <p style="font-size:0.88rem;">${data.alert}</p>
        </div>
      </div>
    `;
  }

  handleSelectAgeTab(index) {
    const data = COURSE_DATA.milestones[index];
    if (!data) return;

    document.querySelectorAll(".age-tab-btn").forEach((b, i) => b.classList.toggle("active", i === index));

    const container = document.getElementById("age-tab-content-area");
    if (!container) return;

    container.innerHTML = this.getMilestoneContentHtml(data);
  }

  // Subtópico 1.3
  getSubtopic3Content() {
    return `
      <div class="academic-section">
        <h3>1. Variações do Desenvolvimento Típico vs. Sinais de Alerta</h3>
        <p>
          Estes sintomas apresentados pela criança não devem ser encarados como corriqueiros, inerentes da fase infantil ou mesmo como uma criança de comportamento difícil. Muitas vezes é apenas uma forma diferente de ver e sentir o mundo, que precisa da sensibilidade e empatia profissional para saber distinguir um desenvolvimento típico dos sinais de alerta!
        </p>

        <div class="clinical-case-box">
          <div class="clinical-case-header">
            <span class="case-badge">Simulação Clínica</span>
            <h4>Situação na Recepção da UBS</h4>
          </div>

          <div class="clinical-case-body">
            <p style="font-size:0.95rem; line-height:1.7; margin-bottom:1rem;">
              A criança chega à consulta de puericultura com os pais, mas desde a recepção, em que tem uma fila de espera e muito barulho, ela começa a ficar irritada, chorar intensamente e não aceita ser tocada por nenhum profissional de saúde. Esta situação merece um olhar mais atencioso?
            </p>

            <div class="case-photo-container">
              <img src="assets/images/consulta-puericultura.jpg" alt="Consulta de Puericultura na UBS">
              <div class="case-photo-caption">Consulta de puericultura: momento propício para escuta qualificada dos pais e observação direta.</div>
            </div>

            <!-- As 4 Perguntas Chave -->
            <div class="interview-checklist">
              <h5 style="font-size:0.95rem; font-weight:700; color:var(--brand-primary-dark); text-transform:uppercase; margin-bottom:0.5rem;">
                Perguntas aos Pais no Rastreio do TEA
              </h5>
              <p style="font-size:0.85rem; color:var(--gray-600); margin-bottom:1rem;">
                Assinale as situações frequentemente relatadas pelos cuidadores:
              </p>

              <label class="interview-item">
                <input type="checkbox" onchange="courseUI.handleCaseCheckboxes()">
                <div class="interview-text">1. "Ele enfileira objetos? (ex: carrinhos, animais...)"</div>
              </label>

              <label class="interview-item">
                <input type="checkbox" onchange="courseUI.handleCaseCheckboxes()">
                <div class="interview-text">2. "Costuma brincar apenas com um tipo de brinquedo? (ex: hiperfoco em dinossauros, carros, números...)"</div>
              </label>

              <label class="interview-item">
                <input type="checkbox" onchange="courseUI.handleCaseCheckboxes()">
                <div class="interview-text">3. "Apresenta dificuldade de interagir com outras crianças? (ex: costuma brincar sozinho, mesmo tendo outras crianças no ambiente)"</div>
              </label>

              <label class="interview-item">
                <input type="checkbox" onchange="courseUI.handleCaseCheckboxes()">
                <div class="interview-text">4. "Em ambientes com muitos sons ele(a) fica irritado, estressado?"</div>
              </label>

              <div id="case-alert-box" class="box-instrucional box-atencao" style="display:none; margin:1rem 0 0 0;">
                <div class="box-instrucional-header">
                  ${SVG_ICONS.alertTriangle(16, '#92400e')}
                  <span>Atenção Profissional</span>
                </div>
                <p style="font-size:0.88rem;">
                  Se as respostas à maioria destas perguntas forem positivas, atenção! Isto pode ser um aviso e a equipe de profissionais da atenção básica deve estar atenta e ciente de que deve ser iniciado o rastreio o mais brevemente possível.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  handleCaseCheckboxes() {
    const checked = document.querySelectorAll(".interview-checklist input[type='checkbox']:checked").length;
    const alertBox = document.getElementById("case-alert-box");
    if (alertBox) {
      alertBox.style.display = checked >= 2 ? "block" : "none";
    }
  }

  // Subtópico 1.4
  getSubtopic4Content() {
    return `
      <div class="academic-section">
        <h3>1. Utilização da Caderneta da Criança e do Prontuário Eletrônico</h3>
        <p>
          Um aliado do profissional de saúde durante as consultas de puericultura consiste na Caderneta da Criança. É essencial estimular os pais a sempre a levarem em todas as consultas de seus filhos. Mesmo dispondo da possibilidade de preencher as informações online no prontuário, não hesite em preencher a versão física também.
        </p>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Consulta Puerperal Domiciliar na 1ª Semana</span>
          </div>
          <p>
            A primeira consulta puerperal deve ocorrer no domicílio nos <strong>primeiros 7 dias de vida</strong>, em que os profissionais devem fazer a visita domiciliar pós-alta hospitalar.
          </p>
        </div>

        <h4 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin:2rem 0 1rem 0;">
          Esquema de Consultas de Puericultura Recomendado
        </h4>

        <div class="timeline-grid">
          ${COURSE_DATA.puericulturaSchedule.map(s => `
            <div class="timeline-row">
              <div class="timeline-col-age">
                <strong>${s.period}</strong>
                <span>${s.type}</span>
              </div>
              <div class="timeline-col-focus">
                ${s.focus}
              </div>
            </div>
          `).join('')}
        </div>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Pontos Relevantes para Avaliar em Toda Consulta de Rotina</span>
          </div>
          <p>
            1. Alimentação da criança;<br>
            2. Peso, comprimento ou altura e perímetro cefálico (este último até os 2 anos);<br>
            3. Vacinas (Calendário Básico do PNI);<br>
            4. Marcos de desenvolvimento infantil;<br>
            5. Prevenção de acidentes;<br>
            6. Identificação de problemas ou riscos para a saúde;<br>
            7. Outros cuidados e orientações gerais.
          </p>
        </div>
      </div>
    `;
  }

  // Subtópico 1.5
  getSubtopic5Content() {
    return `
      <div class="academic-section">
        <h3>1. Vídeos da Fundação Maria Cecília Souto Vidigal & Materiais de Apoio</h3>
        <p>
          Como material complementar, sugerimos os vídeos desenvolvidos pela Fundação Maria Cecília Souto Vidigal sobre a primeira infância, que sintetizam e ampliam nosso olhar profissional para esta fase tão importante.
        </p>

        <div style="background:#ffffff; border-left:4px solid var(--brand-secondary); border:1px solid var(--border-color); border-left-width:4px; padding:1.5rem; margin:1.5rem 0;">
          <blockquote style="font-size:1.25rem; font-style:italic; color:var(--gray-900); line-height:1.5; margin-bottom:0.5rem;">
            "A infância é o chão que pisamos a vida inteira."
          </blockquote>
          <span style="font-size:0.85rem; font-weight:700; color:var(--brand-secondary-dark);">— Lya Luft</span>
        </div>

        <h4 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin:2rem 0 1rem 0;">
          Links e Páginas Oficiais Indicadas no Curso
        </h4>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:35%;">Recurso</th>
              <th>Link Oficial</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700;">Fundação Maria Cecília Souto Vidigal</td>
              <td><a href="https://fundacaomariacecilia.org.br" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">fundacaomariacecilia.org.br ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">UNICEF Brasil — Desenvolvimento Infantil</td>
              <td><a href="https://www.unicef.org/brazil/desenvolvimento-infantil" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">unicef.org/brazil/desenvolvimento-infantil ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">Ministério da Saúde — Primeira Infância</td>
              <td><a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-crianca/primeira-infancia" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">gov.br/saude/primeira-infancia ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">Calendário Básico de Vacinação Infantil (PNI)</td>
              <td><a href="http://pni.datasus.gov.br/calendario_vacina_Infantil.asp" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">pni.datasus.gov.br ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  // Reprodutor de Vídeo
  renderVideoCard(videoId, subtopicId) {
    const video = COURSE_DATA.videos[videoId] || {
      id: videoId,
      title: "Vídeo Educativo",
      author: "Fundação Maria Cecília Souto Vidigal",
      description: "Conteúdo complementar sobre neurodesenvolvimento e primeira infância."
    };

    const isWatched = window.authAndCourseState.isVideoOpened(videoId);

    return `
      <div class="video-card-container ${isWatched ? 'watched' : ''}" id="video-box-${videoId}">
        <div class="video-meta-top">
          <div>
            <div class="video-title-text">${video.title}</div>
            <div class="video-source-text">Fonte: ${video.author}</div>
          </div>
          <span class="video-status-indicator ${isWatched ? 'completed' : ''}" id="v-status-${videoId}">
            ${isWatched ? `${SVG_ICONS.check(12, '#166534')} Vídeo Visualizado` : `${SVG_ICONS.video(12, 'var(--brand-primary)')} Conteúdo em Vídeo`}
          </span>
        </div>

        <p style="font-size:0.88rem; color:var(--gray-700); margin-bottom:1rem;">
          ${video.description}
        </p>

        <div class="video-frame-box"
             onmouseenter="courseUI.onVideoHover('${videoId}', '${subtopicId}')"
             onmouseleave="courseUI.onVideoLeave()">
          <iframe 
            id="iframe-${videoId}"
            src="https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&rel=0&origin=${encodeURIComponent(window.location.origin)}" 
            title="${video.title}" 
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen>
          </iframe>
        </div>

        <div class="video-action-bar">
          <span style="font-size:0.82rem; color:var(--gray-600);" id="v-note-${videoId}">
            ${isWatched
        ? '✓ Visualização registrada'
        : 'Clique no play para assistir aqui ou acesse direto na plataforma:'}
          </span>
          <div>
            <a 
              href="https://www.youtube.com/watch?v=${videoId}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-action btn-action-primary" 
              onclick="courseUI.handleManualVideoConfirmation('${videoId}', '${subtopicId}', 'external')"
              style="display:inline-flex; align-items:center; gap:0.4rem; text-decoration:none; font-size:0.82rem; padding:0.45rem 0.85rem;">
              ${SVG_ICONS.externalLink(12)}
              <span>Abrir no YouTube</span>
            </a>
          </div>
        </div>
      </div>
    `;
  }

  onVideoHover(videoId, subtopicId) {
    this.activeHoveredVideo = { videoId, subtopicId };
  }

  onVideoLeave() {
    this.activeHoveredVideo = null;
  }

  handleManualVideoConfirmation(videoId, subtopicId, source = "play") {
    const isNew = window.authAndCourseState.markVideoOpened(videoId);
    if (isNew) {
      if (source === "play") {
        this.showToast("Reprodução iniciada! Vídeo marcado como assistido.", "success");
      } else if (source === "external") {
        this.showToast("Vídeo aberto no YouTube! Marcado como assistido.", "success");
      }
    }

    const badge = document.getElementById(`v-status-${videoId}`);
    if (badge) {
      badge.className = "video-status-indicator completed";
      badge.innerHTML = `${SVG_ICONS.check(12, '#166534')} Vídeo Visualizado`;
    }

    const box = document.getElementById(`video-box-${videoId}`);
    if (box) box.classList.add("watched");

    const note = document.getElementById(`v-note-${videoId}`);
    if (note) note.textContent = "✓ Visualização registrada";

    this.updateSubtopicAdvanceButton(subtopicId);
    this.renderSidebar();
    this.updateCourseRibbon();
  }

  renderSubtopicFooter(subtopic, moduleObj = null) {
    const found = moduleObj ? { module: moduleObj, subtopic } : window.authAndCourseState.findSubtopic(subtopic.id);
    const mod = found ? found.module : COURSE_DATA.modules[0];
    const currentIndex = mod.subtopics.findIndex(s => s.id === subtopic.id);
    const prevSub = currentIndex > 0 ? mod.subtopics[currentIndex - 1] : null;
    const nextSub = currentIndex < mod.subtopics.length - 1 ? mod.subtopics[currentIndex + 1] : null;

    // Se for o primeiro subtópico de um módulo > 1, o botão anterior volta para o módulo anterior (ou pré-teste no módulo 1)
    let prevTarget = "pretest";
    let prevLabel = "Diagnóstico Inicial";
    if (prevSub) {
      prevTarget = prevSub.id;
      prevLabel = `Subtópico ${prevSub.number}`;
    } else if (mod.number > 1) {
      const prevMod = COURSE_DATA.modules.find(m => m.number === mod.number - 1);
      if (prevMod && prevMod.subtopics.length > 0) {
        const lastPrev = prevMod.subtopics[prevMod.subtopics.length - 1];
        prevTarget = lastPrev.id;
        prevLabel = `Módulo ${prevMod.number}`;
      }
    }

    const romanNumeral = ["", "I", "II", "III", "IV"][mod.number] || mod.number;
    const assessmentSub = mod.subtopics.find(s => s.isAssessment);

    const canAdvance = window.authAndCourseState.canAdvanceSubtopic(subtopic.id);
    const totalVideos = (subtopic.hasVideo && subtopic.videoIds) ? subtopic.videoIds.length : 0;
    const watchedVideosCount = (subtopic.hasVideo && subtopic.videoIds)
      ? subtopic.videoIds.filter(v => window.authAndCourseState.isVideoOpened(v)).length
      : 0;

    return `
      <div class="subtopic-footer-bar">
        <div>
          <button class="btn-action btn-action-secondary" onclick="courseUI.navigateTo('${prevTarget}')" style="display:inline-flex; align-items:center; gap:0.4rem;">
            ${SVG_ICONS.arrowLeft(14)}
            <span>${prevLabel}</span>
          </button>
        </div>

        <div style="font-size:0.82rem; color:var(--gray-600);" id="subtopic-advance-notice">
          ${subtopic.hasVideo && !canAdvance
        ? `<span style="color:var(--brand-accent); font-weight:700; display:inline-flex; align-items:center; gap:0.35rem;">
             ${SVG_ICONS.alertTriangle(14, 'var(--brand-accent)')} 
             Vídeos assistidos: ${watchedVideosCount} de ${totalVideos}. Dê play em todos para avançar.
           </span>`
        : `Subtópico ${subtopic.number} — Módulo ${romanNumeral}`}
        </div>

        <div>
          ${nextSub ? `
            <button 
              class="btn-action ${nextSub.isAssessment ? 'btn-action-success' : 'btn-action-primary'}" 
              id="btn-sub-advance"
              ${canAdvance ? '' : 'disabled'}
              onclick="courseUI.handleAdvanceSubtopic('${subtopic.id}', '${nextSub.id}')"
              style="display:inline-flex; align-items:center; gap:0.5rem;">
              <span>${nextSub.isAssessment ? `Ir para a Avaliação do Módulo ${romanNumeral}` : `Concluir & Avançar para ${nextSub.number}`}</span>
              ${SVG_ICONS.arrowRight(14)}
            </button>
          ` : assessmentSub ? `
            <button 
              class="btn-action btn-action-success" 
              id="btn-sub-advance"
              ${canAdvance ? '' : 'disabled'}
              onclick="courseUI.handleAdvanceSubtopic('${subtopic.id}', '${assessmentSub.id}')"
              style="display:inline-flex; align-items:center; gap:0.5rem;">
              <span>Ir para o Questionário do Módulo ${romanNumeral}</span>
              ${SVG_ICONS.arrowRight(14)}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  updateSubtopicAdvanceButton(subtopicId) {
    const canAdvance = window.authAndCourseState.canAdvanceSubtopic(subtopicId);
    const btn = document.getElementById("btn-sub-advance");
    if (btn) btn.disabled = !canAdvance;

    const noticeEl = document.getElementById("subtopic-advance-notice");
    if (noticeEl) {
      const found = window.authAndCourseState.findSubtopic(subtopicId);
      const subtopic = found ? found.subtopic : null;
      const mod = found ? found.module : null;
      if (subtopic && subtopic.hasVideo && !canAdvance) {
        const total = subtopic.videoIds ? subtopic.videoIds.length : 0;
        const watched = subtopic.videoIds ? subtopic.videoIds.filter(v => window.authAndCourseState.isVideoOpened(v)).length : 0;
        noticeEl.innerHTML = `<span style="color:var(--brand-accent); font-weight:700; display:inline-flex; align-items:center; gap:0.35rem;">
          ${SVG_ICONS.alertTriangle(14, 'var(--brand-accent)')} 
          Vídeos assistidos: ${watched} de ${total}. Assista a todos para avançar.
        </span>`;
      } else if (subtopic && mod) {
        const romanNumeral = ["", "I", "II", "III", "IV"][mod.number] || mod.number;
        noticeEl.innerHTML = `Subtópico ${subtopic.number} — Módulo ${romanNumeral}`;
      }
    }
  }

  handleAdvanceSubtopic(currentId, nextId) {
    if (!window.authAndCourseState.canAdvanceSubtopic(currentId)) {
      this.showToast("Atenção: abra o vídeo deste subtópico para liberar o avanço.", "warning");
      return;
    }

    window.authAndCourseState.completeSubtopicAndAdvance(currentId, nextId);
    this.navigateTo(nextId);
  }

  // --------------------------------------------------------------------------
  // 6. Questionário Avaliativo dos Módulos I, II, III e IV (Critério de 70%)
  // --------------------------------------------------------------------------
  renderModuleQuiz(moduleNumber = 1) {
    const quiz = window.authAndCourseState.getModuleQuizData(moduleNumber);
    const user = window.authAndCourseState.getCurrentUser();
    const quizState = window.authAndCourseState.getModuleQuizState(moduleNumber);
    if (!quiz || !user || !quizState) return;

    const romanNumeral = ["", "I", "II", "III", "IV"][moduleNumber] || moduleNumber;
    const nextMod = COURSE_DATA.modules.find(m => m.number === moduleNumber + 1);
    const nextDestination = nextMod ? nextMod.subtopics[0].id : "posttest";
    const nextButtonLabel = nextMod
      ? `Avançar para o Módulo ${["", "I", "II", "III", "IV"][nextMod.number]} (${nextMod.title.split(': ')[1] || ''})`
      : "Ir para o Pós-Teste & Painel de Evolução";

    const minCorrect = Math.ceil((quiz.passingScorePercentage / 100) * quiz.questions.length);

    let html = `
      <div class="content-box-max">
        <div class="subtopic-academic-header">
          <div class="subtopic-breadcrumb">
            <span>RastreiaTEA</span> / <span>Módulo ${romanNumeral}</span> / <span>Questionário do Módulo</span>
          </div>
          <h1 class="subtopic-title-h1">${quiz.title}</h1>
          <p class="subtopic-objective">
            ${quiz.instructions} (Aprovação mínima: <strong>${quiz.passingScorePercentage}%</strong> — pelo menos ${minCorrect} de ${quiz.questions.length}).
          </p>
        </div>
    `;

    if (quizState.completed) {
      html += `
        <div class="eval-result-banner ${quizState.passed ? 'passed' : 'failed'}">
          <div class="eval-score-box">
            <span class="eval-score-pct">${quizState.percentage}%</span>
            <span class="eval-score-sub">${quizState.passed ? 'Aprovado' : 'Tente Novamente'}</span>
          </div>
          <div class="eval-result-details">
            <h4>${quizState.passed ? `Parabéns! Você foi aprovado(a) no Módulo ${romanNumeral}!` : 'Você não atingiu os 70% necessários.'}</h4>
            <p>
              ${quizState.passed
          ? `Você acertou <strong>${quizState.score} de ${quiz.questions.length} ${quiz.questions.length === 1 ? 'questão' : 'questões'} (${quizState.percentage}%)</strong>! O Módulo ${romanNumeral} foi concluído com sucesso${nextMod ? ` e o Módulo ${["", "I", "II", "III", "IV"][nextMod.number]} já está liberado.` : ' e você já pode realizar o Pós-Teste comparativo!'}`
          : `Você acertou <strong>${quizState.score} de ${quiz.questions.length} ${quiz.questions.length === 1 ? 'questão' : 'questões'} (${quizState.percentage}%)</strong>. É necessário atingir ao menos 70% para avançar.`}
            </p>
            <div style="margin-top:1.25rem; display:flex; gap:0.75rem; flex-wrap:wrap;">
              ${!quizState.passed ? `
                <button class="btn-action btn-action-primary" onclick="courseUI.handleRetryModuleQuiz(${moduleNumber})" style="display:inline-flex; align-items:center; gap:0.5rem;">
                  <span>Refazer Avaliação do Módulo ${romanNumeral}</span>
                </button>
              ` : `
                <button class="btn-action btn-action-success" onclick="courseUI.navigateTo('${nextDestination}')" style="display:inline-flex; align-items:center; gap:0.5rem;">
                  <span>${nextButtonLabel}</span>
                  ${SVG_ICONS.arrowRight(14)}
                </button>
              `}
            </div>
          </div>
        </div>
      `;

      // Exibe gabarito comentado ao passar
      if (quizState.passed) {
        html += `
          <h3 style="font-size:1.1rem; font-weight:700; color:var(--brand-primary-dark); margin:1.5rem 0 1rem 0;">
            Feedback Comentado da Avaliação
          </h3>
          ${quiz.questions.map(q => {
            const userAns = quizState.answers ? quizState.answers[q.id] : null;
            const isCorrect = userAns === q.correctAnswer;
            return `
              <div class="question-card" style="margin-bottom:1rem;">
                <div class="question-top-bar">
                  <span class="question-seq-badge">Questão ${q.number} de ${quiz.questions.length}</span>
                  <span style="font-size:0.8rem; font-weight:700; color:${isCorrect ? '#166534' : 'var(--brand-danger)'};">
                    ${isCorrect ? 'Acertou' : 'Errou'}
                  </span>
                </div>
                <div class="question-statement-text">${q.statement}</div>
                <div class="feedback-callout ${isCorrect ? 'correct' : 'incorrect'}" style="margin-top:0.5rem;">
                  <strong>Comentário:</strong> ${q.feedback}
                </div>
              </div>
            `;
          }).join('')}
        `;
      }
    } else {
      html += `
        <form class="quiz-container" novalidate onsubmit="courseUI.handleModuleQuizSubmit(event, ${moduleNumber})">
      `;

      quiz.questions.forEach((q) => {
        html += `
          <div class="question-card" id="m${moduleNumber}-q-${q.id}">
            <div class="question-top-bar">
              <span class="question-seq-badge">Questão ${q.number} de ${quiz.questions.length}</span>
            </div>
            <div class="question-statement-text">${q.statement}</div>
            <div class="options-list">
        `;

        q.options.forEach((opt) => {
          html += `
            <label class="option-label" onclick="courseUI.handleSelectOption(this, event)">
              <input type="radio" name="${q.id}" value="${opt.value}" style="position:absolute; opacity:0; width:0; height:0; pointer-events:none;">
              <div class="radio-bullet"></div>
              <div class="option-content">${opt.label}</div>
            </label>
          `;
        });

        html += `</div></div>`;
      });

      html += `
          <div class="quiz-action-bar">
            <span style="font-size:0.8rem; color:var(--gray-500);">Critério de aprovação: 70% de acertos.</span>
            <button type="submit" class="btn-action btn-action-primary" style="display:flex; align-items:center; gap:0.5rem;">
              <span>Enviar Avaliação</span>
              ${SVG_ICONS.arrowRight(14)}
            </button>
          </div>
        </form>
      `;
    }

    html += `</div>`;
    this.mainContainer.innerHTML = html;
  }

  renderModule1Quiz() {
    this.renderModuleQuiz(1);
  }

  handleModuleQuizSubmit(e, moduleNumber = 1) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const answers = {};
    const quiz = window.authAndCourseState.getModuleQuizData(moduleNumber);
    if (!quiz) return;

    let firstMissing = null;
    quiz.questions.forEach(q => {
      const val = formData.get(q.id);
      if (!val) {
        if (!firstMissing) firstMissing = q;
      } else {
        answers[q.id] = val;
      }
    });

    if (firstMissing) {
      this.showToast(`Por favor, responda à Questão ${firstMissing.number} antes de enviar.`, "warning");
      const card = document.getElementById(`m${moduleNumber}-q-${firstMissing.id}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.transition = "box-shadow 0.3s";
        card.style.boxShadow = "0 0 0 3px var(--brand-accent)";
        setTimeout(() => { if (card) card.style.boxShadow = "none"; }, 2500);
      }
      return;
    }

    const res = window.authAndCourseState.submitModuleQuiz(moduleNumber, answers);
    if (res.passed) {
      this.showToast(`Parabéns! Aprovado com ${res.percentage}% de acertos!`, "success");
    } else {
      this.showToast(`Você obteve ${res.percentage}%. É necessário atingir 70% para passar.`, "warning");
    }

    this.renderSidebar();
    this.updateCourseRibbon();
    this.renderModuleQuiz(moduleNumber);
    if (typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  handleRetryModuleQuiz(moduleNumber = 1) {
    const user = window.authAndCourseState.getCurrentUser();
    if (!user) return;
    const quizKey = `module${moduleNumber}Quiz`;
    if (user.progress[quizKey]) {
      user.progress[quizKey].completed = false;
      user.progress[quizKey].answers = {};
      window.authAndCourseState.saveProgress();
    }
    this.renderModuleQuiz(moduleNumber);
  }

  // --------------------------------------------------------------------------
  // Ferramentas Interativas dos Módulos II e III
  // --------------------------------------------------------------------------
  selectTeaDomainTab(index) {
    const tabs = document.querySelectorAll("#tea-domain-tabs .age-tab-btn");
    tabs.forEach((b, i) => b.classList.toggle("active", i === index));
    const panes = document.querySelectorAll("#tea-domain-panel .tea-domain-pane");
    panes.forEach((p, i) => {
      p.style.display = i === index ? "block" : "none";
    });
  }

  openNeuroplasticityDialog() {
    let backdrop = document.getElementById("neuro-dialog-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.id = "neuro-dialog-backdrop";
      backdrop.className = "modal-backdrop";
      backdrop.onclick = (e) => {
        if (e.target === backdrop) this.closeNeuroplasticityDialog();
      };
      document.body.appendChild(backdrop);
    }

    backdrop.innerHTML = `
      <div class="modal-card settings-modal-card" role="dialog" aria-modal="true" aria-labelledby="neuro-modal-title">
        <div class="modal-card-header">
          <div class="modal-title-wrap">
            <span class="modal-icon-badge">${SVG_ICONS.info(18, 'var(--brand-primary)')}</span>
            <div>
              <h3 id="neuro-modal-title" class="modal-title">O que é Neuroplasticidade?</h3>
              <p class="modal-subtitle">Módulo III — Base neurobiológica da intervenção precoce</p>
            </div>
          </div>
          <button class="modal-close-btn" onclick="courseUI.closeNeuroplasticityDialog()" aria-label="Fechar janela">
            ${SVG_ICONS.cross(16, 'var(--gray-600)')}
          </button>
        </div>

        <div class="modal-card-body">
          <div class="box-instrucional box-saiba-mais" style="margin-top:0;">
            <div class="box-instrucional-header">
              ${SVG_ICONS.stethoscope(16, 'var(--brand-primary)')}
              <span>Períodos Sensíveis do Desenvolvimento Cerebral</span>
            </div>
            <p>
              Acontece nos primeiros anos de vida, sendo conhecido como <strong>“períodos sensíveis”</strong> de desenvolvimento do cérebro, em que as vias neurais estão sendo moldadas, otimizando o funcionamento cognitivo e comportamental das crianças.
            </p>
            <p style="margin-top:0.75rem;">
              Usufruir dela é relevante, pois as crianças encontram-se mais propensas ao aprendizado e à aquisição de novas habilidades neste período: quanto maiores forem os estímulos de repetição, mais duradouros serão seus impactos, oportunizando o desenvolvimento de áreas específicas, como as <strong>habilidades motoras, a interação social e a comunicação</strong>, assegurando assim uma melhor qualidade de vida.
            </p>
          </div>
        </div>

        <div class="modal-card-footer">
          <button class="btn-action btn-action-primary" onclick="courseUI.closeNeuroplasticityDialog()">
            Entendi
          </button>
        </div>
      </div>
    `;

    backdrop.classList.add("active");
    document.body.classList.add("modal-open");
  }

  closeNeuroplasticityDialog() {
    const backdrop = document.getElementById("neuro-dialog-backdrop");
    if (backdrop) {
      backdrop.classList.remove("active");
    }
    document.body.classList.remove("modal-open");
  }

  selectMchatAnswer(num, val) {
    this.mchatAnswers[num] = val;
    const row = document.getElementById(`mchat-row-${num}`);
    if (row) {
      row.querySelectorAll(".mchat-choice-btn").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.val === val);
      });
    }
    this.updateMchatResult();
  }

  fillMchatExample(mode) {
    if (mode === "medium") {
      // Simula um caso com pontuação 5 (Risco Médio: itens 3=N, 7=N, 9=N, 12=S, 14=N)
      const riskSet = new Set([3, 7, 9, 12, 14]);
      COURSE_DATA.mchatItems.forEach(item => {
        const isRisk = riskSet.has(item.num);
        const ans = isRisk ? item.riskAnswer : (item.riskAnswer === "S" ? "N" : "S");
        this.selectMchatAnswer(item.num, ans);
      });
    }
  }

  resetMchatSimulator() {
    this.mchatAnswers = {};
    document.querySelectorAll(".mchat-choice-btn").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".mchat-item-row").forEach(row => row.classList.remove("risk-flagged"));
    this.updateMchatResult();
  }

  updateMchatResult() {
    const answeredCount = Object.keys(this.mchatAnswers).length;
    const progEl = document.getElementById("mchat-sim-progress");
    if (progEl) progEl.textContent = `${answeredCount} de 20 itens respondidos`;

    let score = 0;
    const flaggedItems = [];
    COURSE_DATA.mchatItems.forEach(item => {
      const ans = this.mchatAnswers[item.num];
      const row = document.getElementById(`mchat-row-${item.num}`);
      const isRisk = ans && ans === item.riskAnswer;
      if (row) row.classList.toggle("risk-flagged", !!isRisk);
      if (isRisk) {
        score++;
        flaggedItems.push(item.num);
      }
    });

    const resultBox = document.getElementById("mchat-result-box");
    if (!resultBox) return;

    if (answeredCount === 0) {
      resultBox.innerHTML = `<div style="font-size:0.88rem; color:var(--gray-600);">Responda aos itens acima (ou clique em <strong>Simular Caso</strong>) para calcular a pontuação total e a conduta na APS.</div>`;
      resultBox.className = "mchat-result-box";
      return;
    }

    let riskClass = "low";
    let riskLabel = "BAIXO RISCO (0 a 2 pontos)";
    let guidance = "Se a criança tiver menos de 24 meses, reavaliar após o segundo aniversário. Nenhuma outra avaliação é requerida, a menos que a evolução clínica indique risco de TEA.";

    if (score >= 8) {
      riskClass = "high";
      riskLabel = "RISCO ELEVADO (8 a 20 pontos)";
      guidance = "Não é necessário fazer a consulta de seguimento: encaminhar imediatamente para avaliação diagnóstica e intervenção precoce.";
    } else if (score >= 3) {
      riskClass = "medium";
      riskLabel = "RISCO MÉDIO (3 a 7 pontos)";
      guidance = "Aplicar a consulta de seguimento (M-CHAT-R/F) sobre os itens pontuados. Se o escore permanecer ≥ 2, encaminhar para avaliação diagnóstica e intervenção precoce. Se 0–1, triagem negativa (acompanhar nas próximas visitas).";
    }

    resultBox.className = `mchat-result-box risk-${riskClass}`;
    resultBox.innerHTML = `
      <div class="mchat-result-header">
        <span class="mchat-score-pill">${score} ${score === 1 ? 'ponto' : 'pontos'}</span>
        <strong>${riskLabel}</strong>
        <span style="font-size:0.78rem; color:var(--gray-600); margin-left:auto;">${answeredCount}/20 respondidos</span>
      </div>
      <p style="font-size:0.88rem; margin:0.4rem 0 0 0; line-height:1.5;">
        ${guidance}
      </p>
      ${flaggedItems.length > 0 ? `<div style="font-size:0.78rem; margin-top:0.4rem; color:var(--gray-700);"><strong>Itens que pontuaram risco:</strong> ${flaggedItems.join(", ")}</div>` : ''}
    `;
  }

  // --------------------------------------------------------------------------
  // 7. Pós-Teste & Painel de Evolução do Aluno
  // --------------------------------------------------------------------------
  renderPostTest() {
    const preTestData = COURSE_DATA.preTest;
    const user = window.authAndCourseState.getCurrentUser();
    const state = user.progress.postTest;

    let html = `
      <div class="content-box-max">
        <div class="subtopic-academic-header">
          <div class="subtopic-breadcrumb">
            <span>RastreiaTEA</span> / <span>Pós-Teste Final</span>
          </div>
          <h1 class="subtopic-title-h1">Pós-Teste & Evolução do Aluno</h1>
          <p class="subtopic-objective">
            Agora que você concluiu os Módulos I, II, III e IV, responda novamente às 5 perguntas iniciais para sabermos exatamente o quanto você evoluiu!
          </p>
        </div>
    `;

    if (state.completed) {
      html += this.getEvolutionDashboardHtml();
    } else {
      html += `
        <form class="quiz-container" novalidate onsubmit="courseUI.handlePostTestSubmit(event)">
      `;

      preTestData.questions.forEach((q) => {
        html += `
          <div class="question-card" id="post-q-${q.id}">
            <div class="question-top-bar">
              <span class="question-seq-badge">Questão ${q.number} de ${preTestData.questions.length}</span>
              <span style="font-size:0.72rem; color:var(--gray-500); text-transform:uppercase; font-weight:600;">Pós-Teste</span>
            </div>
            <div class="question-statement-text">${q.statement}</div>
            <div class="options-list">
        `;

        q.options.forEach((opt) => {
          html += `
            <label class="option-label" onclick="courseUI.handleSelectOption(this, event)">
              <input type="radio" name="${q.id}" value="${opt.value}" style="position:absolute; opacity:0; width:0; height:0; pointer-events:none;">
              <div class="radio-bullet"></div>
              <div class="option-content">${opt.label}</div>
            </label>
          `;
        });

        html += `</div></div>`;
      });

      html += `
          <div class="quiz-action-bar">
            <span style="font-size:0.8rem; color:var(--gray-500);">Ao enviar, o comparativo de evolução e o gabarito comentado serão exibidos.</span>
            <button type="submit" class="btn-action btn-action-primary" style="display:flex; align-items:center; gap:0.5rem;">
              <span>Concluir Pós-Teste e Ver Evolução</span>
              ${SVG_ICONS.arrowRight(14)}
            </button>
          </div>
        </form>
      `;
    }

    html += `</div>`;
    this.mainContainer.innerHTML = html;
  }

  handlePostTestSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const answers = {};

    let firstMissing = null;
    COURSE_DATA.preTest.questions.forEach(q => {
      const val = formData.get(q.id);
      if (!val) {
        if (!firstMissing) firstMissing = q;
      } else {
        answers[q.id] = val;
      }
    });

    if (firstMissing) {
      this.showToast(`Por favor, responda à Questão ${firstMissing.number} antes de concluir o Pós-Teste.`, "warning");
      const card = document.getElementById(`post-q-${firstMissing.id}`);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.style.transition = "box-shadow 0.3s";
        card.style.boxShadow = "0 0 0 3px var(--brand-accent)";
        setTimeout(() => { if (card) card.style.boxShadow = "none"; }, 2500);
      }
      return;
    }

    const report = window.authAndCourseState.submitPostTest(answers);
    const deltaFormatted = report.deltaPercent >= 0 ? `+${report.deltaPercent}%` : `${report.deltaPercent}%`;
    this.showToast(`Pós-teste concluído! Sua variação foi de ${deltaFormatted}.`, "success");
    this.renderSidebar();
    this.updateCourseRibbon();
    this.renderPostTest();
  }

  getEvolutionDashboardHtml() {
    const report = window.authAndCourseState.getComparativeReport();
    const user = window.authAndCourseState.getCurrentUser();
    const preQuestions = COURSE_DATA.preTest.questions;

    return `
      <div class="evolution-report-container">
        <h3 style="font-size:1.35rem; font-weight:800; color:var(--brand-primary-dark); text-align:center; margin-bottom:0.5rem;">
          Painel de Evolução do Conhecimento
        </h3>
        <p style="text-align:center; font-size:0.9rem; color:var(--gray-600); max-width:650px; margin:0 auto 1.5rem auto;">
          Aqui está a comparação entre o seu Questionário Diagnóstico do início e o seu Pós-Teste, <strong>${user.name}</strong>:
        </p>

        <div class="evolution-kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Diagnóstico Inicial (Pré-teste)</div>
            <div class="kpi-val">${report.initialPercent}%</div>
            <div class="kpi-sub">${report.initialScore} acertos de ${report.total}</div>
          </div>

          <div class="kpi-card">
            <div class="kpi-label">Avaliação Final (Pós-teste)</div>
            <div class="kpi-val" style="color:var(--brand-primary);">${report.finalPercent}%</div>
            <div class="kpi-sub">${report.finalScore} acertos de ${report.total}</div>
          </div>

          <div class="kpi-card gain">
            <div class="kpi-label" style="color:#166534;">Sua Evolução</div>
            <div class="kpi-val" style="display:flex; align-items:center; justify-content:center; gap:0.35rem;">
              ${SVG_ICONS.trendingUp(24, '#166534')} ${report.deltaPercent >= 0 ? `+${report.deltaPercent}%` : `${report.deltaPercent}%`}
            </div>
            <div class="kpi-sub" style="color:#166534; font-weight:700;">${report.deltaPercent > 0 ? 'Ganho de conhecimento' : report.deltaPercent === 0 ? 'Desempenho mantido' : 'Revisão recomendada'}</div>
          </div>
        </div>

        <!-- Gabarito Oficial Comentado -->
        <h4 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin:2rem 0 1rem 0;">
          Gabarito Comentado das Questões
        </h4>

        ${preQuestions.map(q => `
          <div style="background:#ffffff; border:1px solid var(--border-color); border-radius:var(--border-radius-sm); padding:1.25rem; margin-bottom:1rem;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">
              <strong style="color:var(--brand-primary-dark); font-size:0.9rem;">Questão ${q.number}</strong>
              <span style="font-weight:700; font-size:0.8rem; background:var(--brand-primary-light); color:var(--brand-primary-dark); padding:0.15rem 0.5rem; border-radius:3px;">
                Resposta Correta: (${q.correctAnswer.toUpperCase()})
              </span>
            </div>
            <div style="font-size:0.88rem; color:var(--gray-800); margin-bottom:0.75rem; white-space:pre-line;">
              ${q.statement}
            </div>
            <div class="feedback-callout correct" style="margin:0;">
              <strong>Explicação:</strong> ${q.explanation}
            </div>
          </div>
        `).join('')}

        <div class="cert-actions-row">
          <button class="btn-action btn-action-primary" onclick="courseUI.navigateTo('welcome')" style="display:inline-flex; align-items:center; gap:0.4rem;">
            <span>Voltar ao Início do Curso</span>
          </button>
        </div>
      </div>
    `;
  }

  toggleUserDropdown(e) {
    if (e) e.stopPropagation();
    const dropdown = document.getElementById("user-dropdown-menu");
    const btn = document.getElementById("user-session-btn");
    if (!dropdown) return;

    const isOpen = dropdown.classList.contains("active");
    if (isOpen) {
      this.closeUserDropdown();
    } else {
      dropdown.classList.add("active");
      if (btn) btn.setAttribute("aria-expanded", "true");
    }
  }

  closeUserDropdown() {
    const dropdown = document.getElementById("user-dropdown-menu");
    const btn = document.getElementById("user-session-btn");
    if (dropdown) dropdown.classList.remove("active");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  openUserDetailsModal() {
    this.openSettingsModal();
  }

  openSettingsModal() {
    this.closeUserDropdown();
    const user = window.authAndCourseState.getCurrentUser();
    if (!user) return;

    let modalBackdrop = document.getElementById("settings-modal-backdrop");
    if (!modalBackdrop) {
      modalBackdrop = document.createElement("div");
      modalBackdrop.id = "settings-modal-backdrop";
      modalBackdrop.className = "modal-backdrop";
      modalBackdrop.onclick = (e) => {
        if (e.target === modalBackdrop) this.closeSettingsModal();
      };
      document.body.appendChild(modalBackdrop);
    }

    modalBackdrop.innerHTML = `
      <div class="modal-card settings-modal-card" role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
        <div class="modal-card-header">
          <div class="modal-title-wrap">
            <span class="modal-icon-badge">${SVG_ICONS.settings(18, 'var(--brand-primary)')}</span>
            <div>
              <h3 id="settings-modal-title" class="modal-title">Configurações da Conta</h3>
              <p class="modal-subtitle">Preferências do perfil e da plataforma</p>
            </div>
          </div>
          <button class="modal-close-btn" onclick="courseUI.closeSettingsModal()" aria-label="Fechar modal">
            ${SVG_ICONS.cross(16, 'var(--gray-600)')}
          </button>
        </div>

        <div class="modal-card-body">
          <div class="settings-user-preview">
            <div class="user-initials-badge badge-lg">${user.avatarInitials}</div>
            <div class="settings-user-info">
              <strong class="settings-user-name">${user.name}</strong>
              <span class="settings-user-email">${user.email}</span>
              <span class="role-badge">Profissional de Saúde (APS)</span>
            </div>
          </div>

          <div class="settings-notice-banner">
            <div class="notice-icon">${SVG_ICONS.info(18, 'var(--brand-primary)')}</div>
            <div class="notice-text">
              <strong>Área em Desenvolvimento</strong>
              <p>As opções de notificações personalizadas, alteração de senha e personalizações visuais estarão disponíveis nas próximas atualizações da plataforma.</p>
            </div>
          </div>

          <div class="settings-section">
            <h4 class="settings-section-title">Preferências Gerais</h4>
            
            <div class="setting-row">
              <div class="setting-row-text">
                <strong>Notificações de Progresso</strong>
                <span>Alertas de aulas e módulos concluídos.</span>
              </div>
              <span class="badge-tag">Em breve</span>
            </div>

            <div class="setting-row">
              <div class="setting-row-text">
                <strong>Modo Escuro (Dark Mode)</strong>
                <span>Interface de alto contraste para leitura noturna.</span>
              </div>
              <span class="badge-tag">Em breve</span>
            </div>

            <div class="setting-row">
              <div class="setting-row-text">
                <strong>Alterar Senha de Acesso</strong>
                <span>Atualização de segurança das credenciais cadastrais.</span>
              </div>
              <span class="badge-tag">Em breve</span>
            </div>
          </div>
        </div>

        <div class="modal-card-footer">
          <button class="btn-primary" onclick="courseUI.closeSettingsModal()" style="min-width:110px;">
            Entendi
          </button>
        </div>
      </div>
    `;

    modalBackdrop.classList.add("active");
    document.body.classList.add("modal-open");
  }

  closeSettingsModal() {
    const modalBackdrop = document.getElementById("settings-modal-backdrop");
    if (modalBackdrop) {
      modalBackdrop.classList.remove("active");
    }
    document.body.classList.remove("modal-open");
  }

  showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
}

window.courseUI = new CourseUI();
