// Progress tracking utility functions
export const PROGRESS_STORAGE_KEY = 'skillcheck-pro-progress';
export const USER_STORAGE_KEY = 'skillcheck-pro-user';

// Get or create user
export function getUser() {
  const userStr = localStorage.getItem(USER_STORAGE_KEY);
  if (userStr) {
    return JSON.parse(userStr);
  }
  
  // Create new user
  const newUser = {
    id: Date.now().toString(),
    name: 'Guest User',
    email: '',
    createdAt: new Date().toISOString(),
    lastActive: new Date().toISOString()
  };
  
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
  return newUser;
}

// Update user
export function updateUser(userData) {
  const user = getUser();
  const updatedUser = {
    ...user,
    ...userData,
    lastActive: new Date().toISOString()
  };
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(updatedUser));
  return updatedUser;
}

// Get progress for all questions
export function getProgress() {
  const progressStr = localStorage.getItem(PROGRESS_STORAGE_KEY);
  return progressStr ? JSON.parse(progressStr) : {};
}

// Update progress for a question
export function updateProgress(questionId, status, code = null) {
  const progress = getProgress();
  const questionProgress = progress[questionId] || {
    questionId,
    status: 'not_started', // not_started, in_progress, completed
    attempts: 0,
    firstAttempt: null,
    lastAttempt: null,
    completedAt: null,
    code: null
  };
  
  questionProgress.attempts += 1;
  questionProgress.lastAttempt = new Date().toISOString();
  
  if (!questionProgress.firstAttempt) {
    questionProgress.firstAttempt = new Date().toISOString();
  }
  
  if (status === 'completed') {
    questionProgress.status = 'completed';
    questionProgress.completedAt = new Date().toISOString();
  } else if (status === 'in_progress') {
    questionProgress.status = 'in_progress';
  }
  
  if (code !== null) {
    questionProgress.code = code;
  }
  
  progress[questionId] = questionProgress;
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  
  return questionProgress;
}

// Get statistics
export function getStatistics(questions) {
  const progress = getProgress();
  const stats = {
    total: questions.length,
    completed: 0,
    inProgress: 0,
    notStarted: 0,
    totalAttempts: 0,
    completionRate: 0
  };
  
  questions.forEach(q => {
    const qProgress = progress[q.id];
    if (qProgress) {
      if (qProgress.status === 'completed') stats.completed++;
      else if (qProgress.status === 'in_progress') stats.inProgress++;
      else stats.notStarted++;
      stats.totalAttempts += qProgress.attempts || 0;
    } else {
      stats.notStarted++;
    }
  });
  
  stats.completionRate = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;
  
  return stats;
}

