"use client";

import React, { useState, useEffect } from 'react';

// ===== GAME DATA =====
const initialGameData = {
  user: {
    email: '',
    username: '',
    xp: 0,
    streak: 1,
    accuracy: 0,
    levelsCompleted: 0,
    totalQuestions: 0,
    correctAnswers: 0,
  },
  levels: [
    {
      id: 1,
      title: "Your Content",
      unlocked: true,
      completed: false,
      questions: [
        {
          id: 1,
          type: "multiple_choice",
          question: "Based on your uploaded document, which concept is most important?",
          options: ["Understanding", "Application", "Analysis", "Synthesis"],
          correctAnswer: "Understanding",
          explanation: "Your document emphasizes the importance of understanding fundamental concepts first!"
        },
        {
          id: 2,
          type: "fill_in_blank",
          question: "The document states that effective learning requires ____.",
          correctAnswer: "practice",
          explanation: "Correct! Your material highlights the need for consistent practice."
        },
        {
          id: 3,
          type: "true_false",
          question: "According to your document, repetition is key to mastery.",
          correctAnswer: true,
          explanation: "Yes! This was a main theme throughout your uploaded content."
        }
      ]
    },
    {
      id: 2,
      title: "Advanced",
      unlocked: false,
      completed: false,
      questions: [
        {
          id: 1,
          type: "multiple_choice",
          question: "Which advanced concept was highlighted in your material?",
          options: ["Integration", "Synthesis", "Analysis", "Evaluation"],
          correctAnswer: "Analysis",
          explanation: "Your document emphasized analytical thinking!"
        }
      ]
    },
    {
      id: 3,
      title: "Mastery",
      unlocked: false,
      completed: false,
      questions: []
    }
  ],
  achievements: [
    {id: 1, title: "First Steps", description: "Complete your first level", icon: "🌟", unlocked: false, xp: 100},
    {id: 2, title: "Quick Learner", description: "Complete 3 levels in one session", icon: "⚡", unlocked: false, xp: 250},
    {id: 3, title: "Perfect Score", description: "Get 100% on your first try", icon: "💯", unlocked: false, xp: 200},
    {id: 4, title: "Upload Master", description: "Upload your first document", icon: "📚", unlocked: false, xp: 150},
    {id: 5, title: "Knowledge Master", description: "Complete all available levels", icon: "🎓", unlocked: false, xp: 1000}
  ]
};

const mascotMessages = {
  welcome: [
    "Hi there! Ready to turn your documents into fun quizzes?",
    "Welcome to learnisle! Let's make learning magical!"
  ],
  upload: [
    "Drop your PDF, document, or image here!",
    "I'll extract all the text and create perfect quizzes!"
  ],
  processing: [
    "Working my magic on your content...",
    "Creating personalized quizzes just for you!"
  ],
  quiz: [
    "Here's a question based on your material!",
    "You've got this! Think about what you uploaded!"
  ],
  correct: [
    "Perfect! You really know your stuff!",
    "Amazing! You understood that perfectly!"
  ],
  incorrect: [
    "Not quite, but you're thinking well!",
    "Close! Let me give you a helpful hint..."
  ],
  levelComplete: [
    "LEVEL UP! You've mastered this content!",
    "Incredible! Ready for the next challenge?"
  ]
};

const getRandomMessage = (type) => {
  const messages = mascotMessages[type];
  return messages[Math.floor(Math.random() * messages.length)];
};

// ===== COMPONENTS =====
function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('demo@learnisle.com');
  const [password, setPassword] = useState('password');
  const [mascotMessage, setMascotMessage] = useState(getRandomMessage('welcome'));

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Authentication:', { email, isLogin });
    onLogin();
  };

  const handleMascotClick = () => {
    setMascotMessage(getRandomMessage('welcome'));
  };

  return (
    <div className="page">
      <div className="auth-container">
        <div className="mascot-section">
          <div className="pixel-mascot bounce" onClick={handleMascotClick}>
            🎓
          </div>
          <div className="speech-bubble">
            <p>{mascotMessage}</p>
          </div>
        </div>

        <h1 className="brand-title">learnisle</h1>
        <p className="brand-subtitle">Turn your documents into magical quizzes!</p>

        <div className="feature-highlights">
          <div className="feature-item">
            <span className="feature-icon">📚</span>
            <span>Upload any document</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🤖</span>
            <span>AI-powered questions</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎮</span>
            <span>Gamified learning</span>
          </div>
        </div>

        <div className="auth-tabs">
          <button 
            type="button" 
            className={`pixel-btn ${isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            type="button" 
            className={`pixel-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pixel-input"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pixel-input"
            required
          />
          <button type="submit" className="pixel-btn btn--primary btn--lg w-full">
            {isLogin ? 'LOGIN' : 'SIGN UP'}
          </button>
          <p className="text-center mt-4" style={{fontSize: '0.9em', color: 'var(--text-medium)'}}>
            Demo mode - any credentials work!
          </p>
        </form>
      </div>
    </div>
  );
}

function UploadPage({ onUploadComplete }) {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [mascotMessage, setMascotMessage] = useState(getRandomMessage('upload'));

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file) => {
    const validTypes = [
      'application/pdf', 
      'application/msword', 
      'image/jpeg', 
      'image/png'
    ];

    if (validTypes.includes(file.type) || file.name.toLowerCase().includes('.pdf')) {
      setUploadedFile(file);
      setMascotMessage(getRandomMessage('upload'));
    } else {
      alert('Please select a supported file: PDF, DOC, JPG, PNG');
    }
  };

  const handleUpload = () => {
    if (!uploadedFile) {
      setUploadedFile(new File(['demo'], 'study-material.pdf', { type: 'application/pdf' }));
    }

    setUploading(true);
    setProgress(0);
    setMascotMessage(getRandomMessage('processing'));

    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15;
        if (newProgress >= 100) {
          clearInterval(interval);
          setMascotMessage(getRandomMessage('levelComplete'));
          setTimeout(() => {
            onUploadComplete();
          }, 1000);
          return 100;
        }
        return newProgress;
      });
    }, 200);
  };

  const handleMascotClick = () => {
    if (!uploading) {
      setMascotMessage(getRandomMessage('upload'));
    }
  };

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <div className="page">
      <div className="upload-container">
        <div className="mascot-section">
          <div className="pixel-mascot bounce" onClick={handleMascotClick}>
            📚
          </div>
          <div className="speech-bubble">
            <p>{mascotMessage}</p>
          </div>
        </div>

        <h1 className="brand-title small">learnisle</h1>
        <h3 className="text-center mb-4">Upload your study materials!</h3>

        <div 
          className={`upload-area ${dragOver ? 'dragover' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <div className="upload-icon">📁</div>
          <h3>{uploadedFile ? uploadedFile.name : 'Drop your PDF, documents or images here!'}</h3>
          <p>PDF • DOC • DOCX • JPG • PNG</p>
        </div>

        <input
          id="file-input"
          type="file"
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          className="hidden"
          onChange={handleFileInputChange}
        />

        {uploading && (
          <div className="mb-4">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-center" style={{color: 'var(--text-dark)', fontWeight: 500}}>
              {Math.floor(progress)}% - AI Processing...
            </p>
          </div>
        )}

        <div className="text-center">
          <button 
            onClick={handleUpload}
            className="pixel-btn btn--primary btn--lg"
            disabled={uploading}
          >
            {uploading ? 'PROCESSING...' : (uploadedFile ? 'PROCESS FILE' : 'UPLOAD STUDY MATERIAL')}
          </button>
        </div>
      </div>
    </div>
  );
}

function GamePage({ gameData, onStartQuiz, onShowProfile }) {
  const [mascotMessage, setMascotMessage] = useState(getRandomMessage('quiz'));

  const handleLevelClick = (level) => {
    if (level.unlocked) {
      onStartQuiz(level);
    } else {
      setMascotMessage("Complete the previous level first!");
    }
  };

  const handleMascotClick = () => {
    setMascotMessage(getRandomMessage('quiz'));
  };

  const handleProfileClick = () => {
    console.log('Profile button clicked - calling onShowProfile');
    onShowProfile();
  };

  return (
    <div className="page">
      <div className="game-header">
        <div className="xp-display">
          <span>⭐</span>
          <span>{gameData.user.xp} XP</span>
        </div>
        <button 
          onClick={handleProfileClick} 
          className="pixel-btn btn--secondary"
          type="button"
        >
          PROFILE
        </button>
      </div>

      <div className="mascot-section">
        <div className="pixel-mascot bounce" onClick={handleMascotClick}>
          🎮
        </div>
        <div className="speech-bubble">
          <p>{mascotMessage}</p>
        </div>
      </div>

      <div className="game-map-container">
        <h2 className="text-center mb-4" style={{fontFamily: 'Press Start 2P', fontSize: '1.5em', color: 'var(--text-heading)'}}>
          LEARNING ADVENTURE MAP
        </h2>

        <div className="levels-path">
          {gameData.levels.map((level, index) => (
            <div key={level.id}>
              {index > 0 && (
                <div style={{
                  width: '6px', 
                  height: '40px', 
                  background: 'repeating-linear-gradient(to bottom, var(--border-color) 0px, var(--border-color) 8px, transparent 8px, transparent 16px)'
                }}></div>
              )}
              <div 
                className={`level-node ${
                  level.unlocked 
                    ? (level.completed ? 'completed' : 'unlocked') 
                    : 'locked'
                }`}
                onClick={() => handleLevelClick(level)}
              >
                <div className="level-number">LEVEL {level.id}</div>
                <div className="level-title">{level.title}</div>
                <div style={{
                  position: 'absolute', 
                  top: '-15px', 
                  right: '-15px', 
                  fontSize: '1.8em'
                }}>
                  {level.completed ? '✅' : level.unlocked ? '🔓' : '🔒'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuizPage({ level, onQuizComplete, onBackToGame }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [mascotMessage, setMascotMessage] = useState(getRandomMessage('quiz'));

  const currentQuestion = level.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === level.questions.length - 1;

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    let isCorrect = false;
    if (currentQuestion.type === 'true_false') {
      isCorrect = (selectedAnswer === 'true') === currentQuestion.correctAnswer;
    } else {
      isCorrect = selectedAnswer.toLowerCase() === String(currentQuestion.correctAnswer).toLowerCase();
    }

    if (isCorrect) {
      setScore(score + 1);
      setMascotMessage(getRandomMessage('correct'));
    } else {
      setMascotMessage(getRandomMessage('incorrect'));
    }

    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      onQuizComplete(score, level.questions.length);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer('');
      setShowFeedback(false);
      setMascotMessage(getRandomMessage('quiz'));
    }
  };

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleInputChange = (e) => {
    setSelectedAnswer(e.target.value);
  };

  const renderQuestion = () => {
    switch (currentQuestion.type) {
      case 'multiple_choice':
        return (
          <div className="options-container">
            {currentQuestion.options?.map((option, index) => (
              <button
                key={index}
                className={`option-button ${selectedAnswer === option ? 'selected' : ''}`}
                onClick={() => handleAnswerSelect(option)}
                disabled={showFeedback}
                type="button"
              >
                {option}
              </button>
            ))}
          </div>
        );

      case 'fill_in_blank':
        return (
          <div>
            <input
              type="text"
              className="pixel-input"
              placeholder="Type your answer..."
              value={selectedAnswer}
              onChange={handleInputChange}
              disabled={showFeedback}
            />
          </div>
        );

      case 'true_false':
        return (
          <div className="true-false-container">
            <button
              className={`tf-button ${selectedAnswer === 'true' ? 'selected' : ''}`}
              onClick={() => handleAnswerSelect('true')}
              disabled={showFeedback}
              type="button"
            >
              TRUE
            </button>
            <button
              className={`tf-button ${selectedAnswer === 'false' ? 'selected' : ''}`}
              onClick={() => handleAnswerSelect('false')}
              disabled={showFeedback}
              type="button"
            >
              FALSE
            </button>
          </div>
        );

      default:
        return <div>Question type not supported</div>;
    }
  };

  return (
    <div className="page">
      <div className="quiz-container">
        <div className="quiz-header">
          <button 
            onClick={onBackToGame} 
            className="pixel-btn btn--secondary"
            type="button"
          >
            ← BACK
          </button>
          <div className="progress-indicator">
            {currentQuestionIndex + 1}/{level.questions.length}
          </div>
        </div>

        <div className="mascot-section">
          <div 
            className="pixel-mascot" 
            onClick={() => setMascotMessage(getRandomMessage('quiz'))}
          >
            🧠
          </div>
          <div className="speech-bubble">
            <p>{mascotMessage}</p>
          </div>
        </div>

        <div className="card question-panel">
          <h3 className="question-text">{currentQuestion.question}</h3>
          {renderQuestion()}
        </div>

        {showFeedback && (
          <div className="card">
            <p className="text-center mb-4" style={{fontSize: '1.2em', color: 'var(--text-dark)'}}>
              {(selectedAnswer.toLowerCase() === String(currentQuestion.correctAnswer).toLowerCase()) || 
               (currentQuestion.type === 'true_false' && (selectedAnswer === 'true') === currentQuestion.correctAnswer)
                ? '✅ Correct!' : '❌ Incorrect'}
            </p>
            <p style={{color: 'var(--text-dark)'}}>{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="quiz-controls">
          {!showFeedback ? (
            <button 
              onClick={handleSubmitAnswer}
              className="pixel-btn btn--primary btn--lg"
              disabled={!selectedAnswer}
              type="button"
            >
              SUBMIT
            </button>
          ) : (
            <button 
              onClick={handleNextQuestion}
              className="pixel-btn btn--primary btn--lg"
              type="button"
            >
              {isLastQuestion ? 'COMPLETE LEVEL' : 'NEXT'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ProfilePage({ gameData, onBackToGame }) {
  const [mascotMessage, setMascotMessage] = useState("Look at your amazing progress!");

  const handleMascotClick = () => {
    setMascotMessage("You're doing great! Keep learning!");
  };

  const handleBackClick = () => {
    console.log('Back button clicked - calling onBackToGame');
    onBackToGame();
  };

  return (
    <div className="page">
      <div className="profile-container">
        <div className="game-header">
          <h1 className="brand-title small">PROFILE</h1>
          <button 
            onClick={handleBackClick} 
            className="pixel-btn btn--secondary"
            type="button"
          >
            ← BACK TO GAME
          </button>
        </div>

        <div className="mascot-section">
          <div className="pixel-mascot bounce" onClick={handleMascotClick}>
            📊
          </div>
          <div className="speech-bubble">
            <p>{mascotMessage}</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card card">
            <div className="stat-value">{gameData.user.streak}</div>
            <div className="stat-label">DAY STREAK</div>
          </div>
          <div className="stat-card card">
            <div className="stat-value">{gameData.user.xp}</div>
            <div className="stat-label">TOTAL XP</div>
          </div>
          <div className="stat-card card">
            <div className="stat-value">1</div>
            <div className="stat-label">SUBJECTS</div>
          </div>
          <div className="stat-card card">
            <div className="stat-value">{gameData.user.levelsCompleted}</div>
            <div className="stat-label">LEVELS DONE</div>
          </div>
        </div>

        <h3 className="text-center mb-4" style={{fontFamily: 'Press Start 2P', color: 'var(--text-heading)'}}>
          ACHIEVEMENTS
        </h3>
        <div className="achievements-grid">
          {gameData.achievements.map(achievement => (
            <div 
              key={achievement.id} 
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">
                {achievement.unlocked ? achievement.icon : '🔒'}
              </div>
              <div className="achievement-info">
                <h4>{achievement.title}</h4>
                <p>{achievement.description}</p>
                <div className="achievement-xp">+{achievement.xp} XP</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ===== MAIN APP COMPONENT =====
export default function Home() {
  const [currentPage, setCurrentPage] = useState('auth');
  const [gameData, setGameData] = useState(initialGameData);
  const [currentLevel, setCurrentLevel] = useState(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('learnisle_data');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setGameData(parsedData);
      } catch (e) {
        console.log('Error loading saved data');
      }
    }
  }, []);

  // Save data to localStorage whenever gameData changes
  useEffect(() => {
    localStorage.setItem('learnisle_data', JSON.stringify(gameData));
  }, [gameData]);

  // Navigation handlers
  const handleLogin = () => {
    setCurrentPage('upload');
  };

  const handleUploadComplete = () => {
    setGameData(prev => ({
      ...prev,
      achievements: prev.achievements.map(achievement => 
        achievement.id === 4 ? { ...achievement, unlocked: true } : achievement
      ),
      user: { ...prev.user, xp: prev.user.xp + 150 }
    }));
    setCurrentPage('game');
  };

  const handleStartQuiz = (level) => {
    setCurrentLevel(level);
    setCurrentPage('quiz');
  };

  const handleShowProfile = () => {
    setCurrentPage('profile');
  };

  const handleBackToGame = () => {
    setCurrentPage('game');
    setCurrentLevel(null);
  };

  const handleQuizComplete = (score, totalQuestions) => {
    if (!currentLevel) return;

    const xpGained = score * 50;
    const levelCompleted = score === totalQuestions;

    setGameData(prev => {
      const updatedLevels = prev.levels.map(level => {
        if (level.id === currentLevel.id) {
          return { ...level, completed: levelCompleted };
        }
        if (level.id === currentLevel.id + 1 && levelCompleted) {
          return { ...level, unlocked: true };
        }
        return level;
      });

      const updatedAchievements = prev.achievements.map(achievement => {
        if (achievement.id === 1 && levelCompleted && !achievement.unlocked) {
          return { ...achievement, unlocked: true };
        }
        if (achievement.id === 3 && score === totalQuestions && !achievement.unlocked) {
          return { ...achievement, unlocked: true };
        }
        return achievement;
      });

      const newTotalQuestions = prev.user.totalQuestions + totalQuestions;
      const newCorrectAnswers = prev.user.correctAnswers + score;
      const newAccuracy = newTotalQuestions > 0 ? Math.round((newCorrectAnswers / newTotalQuestions) * 100) : 0;

      return {
        ...prev,
        levels: updatedLevels,
        achievements: updatedAchievements,
        user: {
          ...prev.user,
          xp: prev.user.xp + xpGained,
          totalQuestions: newTotalQuestions,
          correctAnswers: newCorrectAnswers,
          levelsCompleted: levelCompleted ? prev.user.levelsCompleted + 1 : prev.user.levelsCompleted,
          accuracy: newAccuracy
        }
      };
    });

    setCurrentPage('game');
    setCurrentLevel(null);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
  };

  return (
    <main>
      {/* Sound Toggle */}
      <button 
        className="sound-toggle" 
        onClick={toggleSound}
        type="button"
        title={soundEnabled ? 'Sound On' : 'Sound Off'}
      >
        {soundEnabled ? '🔊' : '🔇'}
      </button>

      {/* Page Router */}
      {currentPage === 'auth' && (
        <AuthPage onLogin={handleLogin} />
      )}

      {currentPage === 'upload' && (
        <UploadPage onUploadComplete={handleUploadComplete} />
      )}

      {currentPage === 'game' && (
        <GamePage 
          gameData={gameData} 
          onStartQuiz={handleStartQuiz} 
          onShowProfile={handleShowProfile}
        />
      )}

      {currentPage === 'quiz' && currentLevel && (
        <QuizPage 
          level={currentLevel} 
          onQuizComplete={handleQuizComplete} 
          onBackToGame={handleBackToGame}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage 
          gameData={gameData} 
          onBackToGame={handleBackToGame}
        />
      )}
    </main>
  );
}
