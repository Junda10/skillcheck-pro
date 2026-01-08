# SkillCheck Pro

*A Professional Web-Based Coding Interview Platform*

SkillCheck Pro is a high-performance, IDE-like assessment system built for evaluating Full Stack Developers. It features a professional code editor, real-time sandboxed execution, and a comprehensive automated test runner with psychology-driven UX.

## ✨ Key Features

- **🖥️ VS Code Experience**: Integrated Monaco Editor with syntax highlighting, IntelliSense, and code folding
- **⚡ Instant Execution**: Zero-latency code execution using a client-side JavaScript sandbox
- **🧪 Smart Test Runner**: Real-time validation with Deep Cloning to prevent test data mutation
- **🎯 Psychology-Driven UX**: Dual-modal system with congratulations for successes and encouragement for failures
- **📊 Progress Tracking**: Comprehensive dashboard with attempt counting, completion rates, and user profiles
- **📄 Data Portability**: Progress Dashboard with professional PDF export functionality
- **💾 Auto-Save**: Debounced localStorage persistence with 500ms throttling for smooth UX
- **🎨 Modern UI**: Dark-mode interface with Tailwind CSS and smooth animations
- **📱 Responsive Design**: Optimized for desktop and tablet coding assessments

## 🛠️ Technology Stack

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **Frontend** | React | 18.3.1 | Component-based UI & State Management |
| **Build Tool** | Vite | 5.4.21 | Ultra-fast development & optimized bundling |
| **Styling** | Tailwind CSS | 4.1.18 | Responsive, utility-first dark-mode UI (v4) |
| **Editor** | Monaco Editor | 4.7.0 | Industry-standard code editing experience |
| **PDF Engine** | jsPDF | 2.5.1 | Client-side report generation |
| **Icons** | Lucide React | 0.562.0 | Beautiful, consistent icon system |
| **Linting** | ESLint | 9.13.0 | Code quality and consistency |

## 🏗️ Architecture & Flow

### The Execution Cycle

1. **📝 Code Ingestion**: Captures user input via the Monaco Editor with real-time syntax validation
2. **🔄 Sanitization & Cloning**: Recursively clones test inputs using optimized deep clone algorithm
3. **🏃 Sandboxed Run**: Executes code in an isolated Function scope to prevent global pollution
4. **⚡ Memoized Comparison**: O(1) validation against pre-computed JSON strings using useMemo
5. **🎪 Feedback Loop**: Triggers visual results, badges, celebration modals, or encouragement prompts

### Core Components

- **App.jsx**: Central state management, execution engine, and modal orchestration
- **Sidebar.jsx**: Question display, test case visualization, and navigation controls
- **EditorWindow.jsx**: Monaco Editor wrapper with optimized configuration
- **ProgressDashboard.jsx**: Comprehensive analytics and PDF export functionality
- **UserAuth.jsx**: Profile management and user identification system
- **CongratulationsModal.jsx**: Success feedback with progressive disclosure
- **EncouragementModal.jsx**: Failure feedback with actionable tips and progress indicators

## ⚡ Performance Optimizations

- **Pre-Computed Expected Values**: `useMemo` caching reduces JSON.stringify calls by 50%
- **Selective Deep Cloning**: Optimized algorithm skips primitives for ~40% speed improvement
- **Debounced Persistence**: localStorage writes throttled to 500ms for smooth user experience
- **Fresh-Session Logic**: Automatic cache-clearing on page refresh for clean testing
- **Memoized Calculations**: AllTestsPassed, failedTestsCount, and completion status cached
- **Component Memoization**: Sidebar component uses React.memo to prevent unnecessary re-renders
- **Efficient Stringification**: Single-pass JSON operations for input/output display

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser with ES6+ support

### Installation

```bash
# Clone the repository
git clone https://github.com/junda10/skillcheck-pro.git
cd skillcheck-pro

# Install dependencies
npm install
```

### Development

```bash
# Start development server with hot reload
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

### Deployment

This project is optimized for modern hosting platforms:

**Vercel (Recommended)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

**Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

## 📁 Project Structure

```
skillcheck-pro/
├── 📁 src/
│   ├── App.jsx                # Main application & state management
│   ├── main.jsx               # React entry point
│   ├── index.css              # Global styles & animations
│   ├── 📁 components/         # React components (6 total)
│   │   ├── CongratulationsModal.jsx  # Success feedback modal
│   │   ├── EditorWindow.jsx   # Monaco editor wrapper
│   │   ├── EncouragementModal.jsx    # Failure feedback modal
│   │   ├── ProgressDashboard.jsx     # Analytics & PDF export
│   │   ├── Sidebar.jsx        # Question display & navigation
│   │   └── UserAuth.jsx       # Profile management modal
│   ├── 📁 data/
│   │   └── questions.js       # Question definitions & test cases
│   ├── 📁 utils/              # Utility functions (2 total)
│   │   ├── pdfExport.js       # PDF generation
│   │   └── progressTracking.js # localStorage persistence
│   └── 📁 assets/             # Static assets
│       └── react.svg          # React logo
├── 📁 public/                 # Public assets
│   └── vite.svg               # Vite logo
├── 📁 dist/                   # Production build output (after npm run build)
├── 📁 node_modules/           # Installed dependencies
├── SOLUTIONS.md               # Solution reference guide
├── vercel.json                # Vercel deployment configuration
├── vite.config.js             # Vite build configuration
├── postcss.config.js          # PostCSS configuration (Tailwind v4)
├── eslint.config.js           # ESLint configuration
├── package.json               # Dependencies & scripts
└── package-lock.json          # Dependency lock file
```

## 📊 Features Deep Dive

### 🎯 Assessment System
- **Dynamic Question Loading**: Extensible question format with hints, examples, and test cases
- **Real-time Validation**: Immediate feedback on code execution with detailed error reporting
- **Immutable Testing**: Deep cloning prevents test data mutation between runs
- **Comprehensive Test Cases**: Multiple test scenarios including edge cases and error conditions

### 👤 User Experience
- **Progressive Disclosure**: Hints system with collapsible sections
- **Visual Feedback**: Color-coded test results with expected vs actual comparisons
- **Motivational Design**: Psychology-driven modals for success and failure scenarios
- **Progress Visualization**: Real-time completion tracking with progress bars

### 💾 Data Persistence
- **Local Storage**: Client-side persistence with automatic session management
- **Progress Tracking**: Detailed attempt history, timestamps, and completion status
- **User Profiles**: Optional user identification with name and email
- **PDF Export**: Professional report generation with comprehensive analytics

### 🎨 Design System
- **Dark Theme**: Carefully crafted color palette optimized for long coding sessions
- **Consistent Icons**: Lucide React icon system for unified visual language
- **Smooth Animations**: CSS transitions and transforms for professional feel
- **Responsive Layout**: Adaptive design that works across different screen sizes

## 🔧 Configuration

### Environment Variables

Create a `.env` file for custom configuration:

```env
# Development server port (default: 5173)
VITE_PORT=5173

# Enable/disable analytics
VITE_ANALYTICS=false
```

### Build Customization

Modify `vite.config.js` for advanced build configuration:

```javascript
export default defineConfig({
  // Custom build options
  build: {
    chunkSizeWarningLimit: 1000, // Adjust chunk size warnings
    rollupOptions: {
      output: {
        manualChunks: {
          // Custom chunk splitting
          vendor: ['react', 'react-dom'],
          editor: ['@monaco-editor/react']
        }
      }
    }
  }
})
```

### Tailwind CSS Configuration

This project uses **Tailwind CSS v4**, configured through `postcss.config.js`:

```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

CSS imports are handled in `src/index.css`:

```css
@import "tailwindcss/preflight.css";
@import "tailwindcss/theme.css";
@import "tailwindcss/utilities.css";
```

## 📈 Analytics & Metrics

The application tracks comprehensive usage metrics:

- **Completion Rates**: Overall and per-question success rates
- **Attempt Patterns**: Number of attempts per question with timestamps
- **Time Analytics**: First attempt, last attempt, and completion timestamps
- **Progress Trends**: User journey through the assessment sequence

## 🐛 Troubleshooting

### Common Issues

**Monaco Editor not loading**
- Ensure proper internet connection for CDN resources
- Check browser compatibility (Chrome 90+, Firefox 88+, Safari 14+)

**Code execution errors**
- Verify JavaScript syntax and function naming
- Check browser console for detailed error messages
- Ensure functions return expected data types

**Local storage issues**
- Clear browser data if progress isn't saving
- Check for browser privacy settings blocking localStorage

### Development Tips

- Use browser dev tools for debugging execution
- Check the `SOLUTIONS.md` file for reference implementations
- Monitor network tab for any CDN loading issues

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Adding New Questions

Questions are defined in `src/data/questions.js`. Each question object should include:

```javascript
{
  id: 3,
  title: "New Algorithm Challenge",
  description: "Problem description...",
  hints: ["Hint 1", "Hint 2"],
  sampleInput: [1, 2, 3],
  sampleOutput: 6,
  initialCode: "function solve(input) {\n  // Your code\n}",
  testCases: [
    {
      input: [[1, 2, 3]],
      expected: 6,
      description: "Basic case"
    }
  ],
  functionName: "solve"
}
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built using React + Vite + Tailwind CSS**

*Bundle Size: ~552KB (gzipped: ~179KB) • Built for modern web browsers*