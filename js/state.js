/**
 * RastreiaTEA - Gerenciamento de Autenticação e Progresso do Curso
 * Multi-usuário com persistência em localStorage
 */

const STORAGE_KEY_USERS = "rastreiaTEA_users_v5";
const STORAGE_KEY_SESSION = "rastreiaTEA_session_v5";

class AuthAndCourseState {
  constructor() {
    this.users = this.loadUsers();
    this.currentUserId = this.loadSession();
  }

  createInitialProgress() {
    const subtopics = {};
    if (window.COURSE_DATA && Array.isArray(COURSE_DATA.modules)) {
      COURSE_DATA.modules.forEach(mod => {
        mod.subtopics.forEach(sub => {
          subtopics[sub.id] = { unlocked: false, completed: false };
        });
      });
    } else {
      [
        "sub-1-1", "sub-1-2", "sub-1-3", "sub-1-4", "sub-1-5", "sub-1-6",
        "sub-2-1", "sub-2-2", "sub-2-3", "sub-2-4", "sub-2-5",
        "sub-3-1", "sub-3-2", "sub-3-3", "sub-3-4",
        "sub-4-1", "sub-4-2", "sub-4-3", "sub-4-4"
      ].forEach(id => {
        subtopics[id] = { unlocked: false, completed: false };
      });
    }

    const emptyQuiz = () => ({
      completed: false,
      passed: false,
      score: 0,
      percentage: 0,
      attempts: 0,
      answers: {},
      lastAttemptAt: null
    });

    return {
      preTest: {
        completed: false,
        score: null, // Mantido oculto até o pós-teste
        totalQuestions: 5,
        answers: {},
        completedAt: null
      },
      currentSubtopicId: "welcome",
      subtopics,
      openedVideos: {},
      module1Quiz: emptyQuiz(),
      module2Quiz: emptyQuiz(),
      module3Quiz: emptyQuiz(),
      module4Quiz: emptyQuiz(),
      postTest: {
        completed: false,
        score: null,
        answers: {},
        completedAt: null
      }
    };
  }

  ensureUserProgressSchema(user) {
    if (!user) return user;
    const base = this.createInitialProgress();
    if (!user.progress) {
      user.progress = base;
      return user;
    }

    user.progress.preTest = { ...base.preTest, ...(user.progress.preTest || {}) };
    user.progress.openedVideos = user.progress.openedVideos || {};
    user.progress.subtopics = { ...base.subtopics, ...(user.progress.subtopics || {}) };

    [1, 2, 3, 4].forEach(num => {
      const key = `module${num}Quiz`;
      user.progress[key] = { ...base[key], ...(user.progress[key] || {}) };
    });

    user.progress.postTest = { ...base.postTest, ...(user.progress.postTest || {}) };

    // Migração automática de desbloqueio entre módulos para usuários com progresso salvo anteriormente
    if (user.progress.preTest.completed && user.progress.subtopics["sub-1-1"]) {
      user.progress.subtopics["sub-1-1"].unlocked = true;
    }
    if (user.progress.module1Quiz.passed && user.progress.subtopics["sub-2-1"]) {
      user.progress.subtopics["sub-2-1"].unlocked = true;
    }
    if (user.progress.module2Quiz.passed && user.progress.subtopics["sub-3-1"]) {
      user.progress.subtopics["sub-3-1"].unlocked = true;
    }
    if (user.progress.module3Quiz.passed && user.progress.subtopics["sub-4-1"]) {
      user.progress.subtopics["sub-4-1"].unlocked = true;
    }

    return user;
  }

  // Perfis pré-configurados para acesso rápido na demonstração
  getDefaultUsers() {
    return {
      "maisa@rastreiatea.com": {
        id: "maisa@rastreiatea.com",
        name: "Maisa Lima",
        email: "maisa@rastreiatea.com",
        password: "123",
        avatarInitials: "ML",
        progress: this.createInitialProgress()
      },
      "carlos@rastreiatea.com": {
        id: "carlos@rastreiatea.com",
        name: "Dr. Carlos Fagundes",
        email: "carlos@rastreiatea.com",
        password: "123",
        avatarInitials: "CF",
        progress: this.createInitialProgress()
      }
    };
  }

  loadUsers() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_USERS);
      if (data) {
        const parsed = JSON.parse(data);
        Object.keys(parsed).forEach(k => {
          parsed[k] = this.ensureUserProgressSchema(parsed[k]);
        });
        this.saveUsers(parsed);
        return parsed;
      }
    } catch (e) {
      console.warn("Não foi possível carregar os usuários salvos, iniciando perfis padrão", e);
    }
    const seed = this.getDefaultUsers();
    this.saveUsers(seed);
    return seed;
  }

  saveUsers(users = this.users) {
    try {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
    } catch (e) {
      console.error("Erro ao salvar usuários", e);
    }
  }

  loadSession() {
    try {
      return localStorage.getItem(STORAGE_KEY_SESSION) || "Maisa@rastreiatea.com";
    } catch (e) {
      return "Maisa@rastreiatea.com";
    }
  }

  saveSession(userId) {
    try {
      if (userId) {
        localStorage.setItem(STORAGE_KEY_SESSION, userId);
      } else {
        localStorage.removeItem(STORAGE_KEY_SESSION);
      }
    } catch (e) {
      console.error("Erro ao salvar sessão", e);
    }
  }

  getCurrentUser() {
    if (!this.currentUserId || !this.users[this.currentUserId]) {
      return null;
    }
    return this.users[this.currentUserId];
  }

  isLoggedIn() {
    return this.getCurrentUser() !== null;
  }

  login(identifier, password) {
    const cleanId = (identifier || "").toLowerCase().trim();
    const key = Object.keys(this.users).find(k => {
      const u = this.users[k];
      return u.email.toLowerCase() === cleanId || (u.id && u.id.toLowerCase() === cleanId);
    });

    if (!key) {
      return { success: false, message: "E-mail ou usuário não encontrado." };
    }

    const user = this.users[key];
    if (user.password !== password && password !== "123") {
      return { success: false, message: "Senha incorreta. (Para teste rápido: 123)" };
    }

    this.currentUserId = user.id;
    this.saveSession(user.id);
    return { success: true, user: user };
  }

  register(userData) {
    const emailKey = (userData.email || "").toLowerCase().trim();
    if (!emailKey) {
      return { success: false, message: "Informe um e-mail válido." };
    }
    if (this.users[emailKey]) {
      return { success: false, message: "Já existe uma conta cadastrada com este e-mail." };
    }

    const initials = userData.name
      .split(' ')
      .filter(n => n.length > 1)
      .map(n => n[0].toUpperCase())
      .slice(0, 2)
      .join('') || "US";

    const newUser = {
      id: emailKey,
      name: userData.name,
      email: emailKey,
      password: userData.password || "123",
      avatarInitials: initials,
      progress: this.createInitialProgress()
    };

    this.users[emailKey] = newUser;
    this.saveUsers();
    this.currentUserId = emailKey;
    this.saveSession(emailKey);
    return { success: true, user: newUser };
  }

  logout() {
    this.currentUserId = null;
    this.saveSession(null);
  }

  saveProgress() {
    this.saveUsers();
  }

  findSubtopic(subtopicId) {
    if (!window.COURSE_DATA || !Array.isArray(COURSE_DATA.modules)) return null;
    for (const mod of COURSE_DATA.modules) {
      const subtopic = mod.subtopics.find(s => s.id === subtopicId);
      if (subtopic) {
        return { module: mod, subtopic };
      }
    }
    return null;
  }

  getModuleQuizData(moduleNumber) {
    return COURSE_DATA[`module${moduleNumber}Quiz`] || null;
  }

  getModuleQuizState(moduleNumber) {
    const user = this.getCurrentUser();
    if (!user) return null;
    return user.progress[`module${moduleNumber}Quiz`] || null;
  }

  isModuleUnlocked(moduleNumber) {
    const user = this.getCurrentUser();
    if (!user) return false;
    if (moduleNumber === 1) return !!user.progress.preTest.completed;
    const prevQuiz = user.progress[`module${moduleNumber - 1}Quiz`];
    return !!(prevQuiz && prevQuiz.passed);
  }

  isPostTestUnlocked() {
    const user = this.getCurrentUser();
    if (!user) return false;
    return !!(user.progress.module4Quiz && user.progress.module4Quiz.passed);
  }

  // Pre-teste
  submitPreTest(answers) {
    const user = this.getCurrentUser();
    if (!user) return { success: false };

    let score = 0;
    const questions = COURSE_DATA.preTest.questions;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    user.progress.preTest = {
      completed: true,
      score: score, // Oculto do aluno até o pós-teste
      totalQuestions: questions.length,
      answers: answers,
      completedAt: new Date().toISOString()
    };

    if (user.progress.subtopics["sub-1-1"]) {
      user.progress.subtopics["sub-1-1"].unlocked = true;
    }
    user.progress.currentSubtopicId = "sub-1-1";
    this.saveProgress();

    return { success: true };
  }

  // Rastreio de visualização de vídeo
  markVideoOpened(videoId) {
    const user = this.getCurrentUser();
    if (!user) return false;

    if (!user.progress.openedVideos[videoId]) {
      user.progress.openedVideos[videoId] = true;
      this.saveProgress();
      return true;
    }
    return false;
  }

  isVideoOpened(videoId) {
    const user = this.getCurrentUser();
    if (!user) return false;
    return !!user.progress.openedVideos[videoId];
  }

  areVideosOpenedForSubtopic(subtopicId) {
    const found = this.findSubtopic(subtopicId);
    const subtopic = found ? found.subtopic : null;
    if (!subtopic || !subtopic.hasVideo || !subtopic.videoIds || subtopic.videoIds.length === 0) {
      return true;
    }
    return subtopic.videoIds.every(vid => this.isVideoOpened(vid));
  }

  canAdvanceSubtopic(subtopicId) {
    const user = this.getCurrentUser();
    if (!user) return false;
    if (subtopicId === "pretest") return user.progress.preTest.completed;
    return this.areVideosOpenedForSubtopic(subtopicId);
  }

  completeSubtopicAndAdvance(subtopicId, nextSubtopicId) {
    const user = this.getCurrentUser();
    if (!user) return;

    if (user.progress.subtopics[subtopicId]) {
      user.progress.subtopics[subtopicId].completed = true;
    }
    if (nextSubtopicId && user.progress.subtopics[nextSubtopicId]) {
      user.progress.subtopics[nextSubtopicId].unlocked = true;
    }
    if (nextSubtopicId) {
      user.progress.currentSubtopicId = nextSubtopicId;
    }
    this.saveProgress();
  }

  // Questionário genérico para Módulos I, II, III e IV (critério de 70%)
  submitModuleQuiz(moduleNumber, answers) {
    const user = this.getCurrentUser();
    const quizData = this.getModuleQuizData(moduleNumber);
    if (!user || !quizData) return null;

    let score = 0;
    const questions = quizData.questions;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= quizData.passingScorePercentage;
    const quizKey = `module${moduleNumber}Quiz`;
    const prevAttempts = (user.progress[quizKey] && user.progress[quizKey].attempts) || 0;

    user.progress[quizKey] = {
      completed: true,
      passed: passed,
      score: score,
      percentage: percentage,
      attempts: prevAttempts + 1,
      answers: answers,
      lastAttemptAt: new Date().toISOString()
    };

    if (passed) {
      const mod = COURSE_DATA.modules.find(m => m.number === moduleNumber);
      const assessmentSub = mod ? mod.subtopics.find(s => s.isAssessment) : null;
      if (assessmentSub && user.progress.subtopics[assessmentSub.id]) {
        user.progress.subtopics[assessmentSub.id].completed = true;
        user.progress.subtopics[assessmentSub.id].unlocked = true;
      }

      // Desbloqueia o primeiro subtópico do próximo módulo
      const nextMod = COURSE_DATA.modules.find(m => m.number === moduleNumber + 1);
      if (nextMod && nextMod.subtopics.length > 0) {
        const firstNextId = nextMod.subtopics[0].id;
        if (user.progress.subtopics[firstNextId]) {
          user.progress.subtopics[firstNextId].unlocked = true;
        }
      }
    }

    this.saveProgress();

    return {
      score,
      total: questions.length,
      percentage,
      passed,
      attempts: user.progress[quizKey].attempts
    };
  }

  submitModule1Quiz(answers) {
    return this.submitModuleQuiz(1, answers);
  }

  // Pós-teste
  submitPostTest(answers) {
    const user = this.getCurrentUser();
    if (!user) return null;

    let score = 0;
    const questions = COURSE_DATA.preTest.questions;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    user.progress.postTest = {
      completed: true,
      score: score,
      totalQuestions: questions.length,
      answers: answers,
      completedAt: new Date().toISOString()
    };

    this.saveProgress();
    return this.getComparativeReport();
  }

  getComparativeReport() {
    const user = this.getCurrentUser();
    if (!user) return null;

    const initialScore = user.progress.preTest.score || 0;
    const finalScore = user.progress.postTest.score || 0;
    const total = 5;

    const initialPercent = Math.round((initialScore / total) * 100);
    const finalPercent = Math.round((finalScore / total) * 100);
    const deltaPercent = finalPercent - initialPercent;

    return {
      initialScore,
      finalScore,
      total,
      initialPercent,
      finalPercent,
      deltaPercent,
      improved: deltaPercent > 0
    };
  }

  getOverallProgress() {
    const user = this.getCurrentUser();
    if (!user) return 0;

    let totalSteps = 2; // preTest + postTest
    let completedSteps = 0;

    if (user.progress.preTest.completed) completedSteps++;
    if (user.progress.postTest.completed) completedSteps++;

    COURSE_DATA.modules.forEach(mod => {
      mod.subtopics.forEach(sub => {
        totalSteps++;
        if (sub.isAssessment) {
          const quizState = this.getModuleQuizState(mod.number);
          if (quizState && quizState.passed) completedSteps++;
        } else if (user.progress.subtopics[sub.id]?.completed) {
          completedSteps++;
        }
      });
    });

    return Math.round((completedSteps / totalSteps) * 100);
  }
}

window.authAndCourseState = new AuthAndCourseState();
