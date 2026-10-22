/**
 * RastreiaTEA - Gerenciamento de Autenticação e Progresso do Curso
 * Multi-usuário com persistência em localStorage
 */

const STORAGE_KEY_USERS = "rastreiaTEA_users_v4";
const STORAGE_KEY_SESSION = "rastreiaTEA_session_v4";

class AuthAndCourseState {
  constructor() {
    this.users = this.loadUsers();
    this.currentUserId = this.loadSession();
  }

  // Perfis pré-configurados para acesso rápido na demonstração
  getDefaultUsers() {
    return {
      "juliana@rastreiatea.com": {
        id: "juliana@rastreiatea.com",
        name: "Juliana Mendes",
        email: "juliana@rastreiatea.com",
        password: "123",
        role: "Enfermeira",
        avatarInitials: "JM",
        progress: {
          preTest: {
            completed: false,
            score: null, // Mantido oculto até o pós-teste
            totalQuestions: 5,
            answers: {},
            completedAt: null
          },
          currentSubtopicId: "welcome",
          subtopics: {
            "sub-1-1": { unlocked: false, completed: false },
            "sub-1-2": { unlocked: false, completed: false },
            "sub-1-3": { unlocked: false, completed: false },
            "sub-1-4": { unlocked: false, completed: false },
            "sub-1-5": { unlocked: false, completed: false },
            "sub-1-6": { unlocked: false, completed: false }
          },
          openedVideos: {},
          module1Quiz: {
            completed: false,
            passed: false,
            score: 0,
            percentage: 0,
            attempts: 0,
            answers: {},
            lastAttemptAt: null
          },
          postTest: {
            completed: false,
            score: null,
            answers: {},
            completedAt: null
          }
        }
      },
      "carlos@rastreiatea.com": {
        id: "carlos@rastreiatea.com",
        name: "Dr. Carlos Fagundes",
        email: "carlos@rastreiatea.com",
        password: "123",
        role: "Médico Pediatra",
        avatarInitials: "CF",
        progress: {
          preTest: {
            completed: false,
            score: null,
            totalQuestions: 5,
            answers: {},
            completedAt: null
          },
          currentSubtopicId: "welcome",
          subtopics: {
            "sub-1-1": { unlocked: false, completed: false },
            "sub-1-2": { unlocked: false, completed: false },
            "sub-1-3": { unlocked: false, completed: false },
            "sub-1-4": { unlocked: false, completed: false },
            "sub-1-5": { unlocked: false, completed: false },
            "sub-1-6": { unlocked: false, completed: false }
          },
          openedVideos: {},
          module1Quiz: {
            completed: false,
            passed: false,
            score: 0,
            percentage: 0,
            attempts: 0,
            answers: {},
            lastAttemptAt: null
          },
          postTest: {
            completed: false,
            score: null,
            answers: {},
            completedAt: null
          }
        }
      }
    };
  }

  loadUsers() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_USERS);
      if (data) {
        return JSON.parse(data);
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
      return localStorage.getItem(STORAGE_KEY_SESSION) || "juliana@rastreiatea.com";
    } catch (e) {
      return "juliana@rastreiatea.com";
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
      role: userData.role || "Profissional de Saúde",
      avatarInitials: initials,
      progress: {
        preTest: {
          completed: false,
          score: null,
          totalQuestions: 5,
          answers: {},
          completedAt: null
        },
        currentSubtopicId: "welcome",
        subtopics: {
          "sub-1-1": { unlocked: false, completed: false },
          "sub-1-2": { unlocked: false, completed: false },
          "sub-1-3": { unlocked: false, completed: false },
          "sub-1-4": { unlocked: false, completed: false },
          "sub-1-5": { unlocked: false, completed: false },
          "sub-1-6": { unlocked: false, completed: false }
        },
        openedVideos: {},
        module1Quiz: {
          completed: false,
          passed: false,
          score: 0,
          percentage: 0,
          attempts: 0,
          answers: {},
          lastAttemptAt: null
        },
        postTest: {
          completed: false,
          score: null,
          answers: {},
          completedAt: null
        }
      }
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

    user.progress.subtopics["sub-1-1"].unlocked = true;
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
    const subtopic = COURSE_DATA.modules[0].subtopics.find(s => s.id === subtopicId);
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

  // Questionário do Módulo I (critério de 70%)
  submitModule1Quiz(answers) {
    const user = this.getCurrentUser();
    if (!user) return null;

    let score = 0;
    const questions = COURSE_DATA.module1Quiz.questions;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score++;
      }
    });

    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= COURSE_DATA.module1Quiz.passingScorePercentage;

    user.progress.module1Quiz = {
      completed: true,
      passed: passed,
      score: score,
      percentage: percentage,
      attempts: (user.progress.module1Quiz.attempts || 0) + 1,
      answers: answers,
      lastAttemptAt: new Date().toISOString()
    };

    if (passed) {
      user.progress.subtopics["sub-1-6"].completed = true;
      user.progress.subtopics["sub-1-6"].unlocked = true;
    }

    this.saveProgress();

    return {
      score,
      total: questions.length,
      percentage,
      passed,
      attempts: user.progress.module1Quiz.attempts
    };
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

    let totalSteps = 7;
    let completedSteps = 0;

    if (user.progress.preTest.completed) completedSteps++;
    ["sub-1-1", "sub-1-2", "sub-1-3", "sub-1-4", "sub-1-5"].forEach(id => {
      if (user.progress.subtopics[id]?.completed) completedSteps++;
    });
    if (user.progress.module1Quiz.passed) completedSteps++;

    return Math.round((completedSteps / totalSteps) * 100);
  }
}

window.authAndCourseState = new AuthAndCourseState();
