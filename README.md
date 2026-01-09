# 🎯 LFA Builder - Logical Framework Approach Designer

A comprehensive, interactive web application for designing Logical Framework Approaches (LFAs) for educational programs. Built for educational organizations in India, especially for the **Shikshagraha hackathon**.

---

## ✨ Key Features

### 🎯 6-Step Guided Wizard
1. **Problem Statement** - Define the educational challenge
2. **Student Outcomes** - Specify measurable student-level changes
3. **Intervention Approach** - Describe your program methodology
4. **Stakeholder Mapping** - Identify key actors across system levels
5. **Practice Changes** - Define behavioral shifts needed
6. **Outcome Indicators** - Create SMART measurement framework

### 🏆 Gamification System
Earn 8 achievement badges as you progress through your LFA design.

### 📊 Live Visualization
- **Theory of Change Diagram** - SVG flowchart showing logical progression
- **Framework Preview** - Real-time display of your LFA
- **Progress Tracking** - Visual indicators of completion percentage

### 📚 Template Library
Pre-built templates:
- **Foundational Literacy & Numeracy (FLN)**
- **School Leadership & Management**
- **Inclusive Education**

### 🤖 AI Suggestions
Context-aware tips at each step based on your progress.

### 📤 Multi-Format Export
- **HTML** - Professional, printable document
- **JSON** - Machine-readable format for storage
- **CSV** - Spreadsheet format for analysis

### 💾 Auto-Save
Automatic browser storage - your work is always saved.

### ✓ Logic Validation
Intelligent checks for completeness and coherence.

---

## 🚀 Getting Started

### Quick Start
1. Download all files
2. Open `index.html` in any modern browser
3. Start designing your LFA!

### Using a Local Server
```bash
# Python
python -m http.server 8000

# Node.js
npx http-server -p 8000
```

---

## 📁 Project Structure

```
lfa-builder/
├── index.html           # Main application
├── style.css            # Styling & animations
├── js/
│   ├── app.js          # Core logic
│   ├── validation.js   # Validation rules
│   ├── gamification.js # Badge system
│   ├── visualization.js # Theory of Change diagram
│   ├── templates.js    # Template library
│   ├── ai.js           # Suggestions engine
│   └── export.js       # Export functions
├── data/
│   └── templates.json  # Pre-built templates
└── README.md           # This file
```

---

## 🎮 How to Use

### Step 1: Problem Statement (2-3 min)
Describe the specific educational challenge in 20+ characters. Include who is affected and the scale.

### Step 2: Student Outcomes (3-5 min)
Define 2-4 measurable changes you want for students. Focus on student impact, not activities.

### Step 3: Intervention Approach (5-10 min)
Describe your program model and how it will create your outcomes.

### Step 4: Stakeholder Mapping (3 min)
Select 2+ groups of key actors needed for success. Include multiple system levels.

### Step 5: Practice Changes (5 min)
Define specific behaviors that should change. Make it observable and trackable.

### Step 6: Indicators (5-10 min)
Create 2-5 SMART indicators to measure progress. Mix outcome and output indicators.

### Export Your Framework
Choose from HTML, JSON, or CSV formats to share with your team.

---

## 📊 Validation Rules

| Step | Requirement | Min | Logic Check |
|------|-------------|-----|-------------|
| 1 | Problem | 20+ chars | — |
| 2 | Outcomes | 1-5 | Link to problem |
| 3 | Approach | 20+ chars | Explains how |
| 4 | Stakeholders | 2+ groups | Multiple levels |
| 5 | Practice Changes | 2+ | One per group (ideal) |
| 6 | Indicators | 2+ | One per outcome (ideal) |

---

## 💾 Data Storage

- **Method**: Browser LocalStorage
- **Auto-save**: Yes, every change
- **Privacy**: All data stays on your device
- **Backup**: Export to JSON for manual backups

---

## 🎨 Design Features

- **Dark theme** with cyan/blue accents
- **Glassmorphism effects** for modern UI
- **Fully responsive** (desktop, tablet, mobile)
- **Smooth animations** for great UX
- **Accessible** color contrast and font sizes

---

## 🔧 Advanced Features

### Customization
1. **Add Templates**: Edit `data/templates.json`
2. **Change Colors**: Modify CSS variables in `style.css`
3. **Add Indicators**: Update `sampleIndicators` in `app.js`
4. **Add Stakeholders**: Update `sampleStakeholders` in `app.js`

### API Structure
All modules export objects with methods:
- `Validation.validate(state)`
- `Gamification.renderBadgesHTML(state)`
- `Visualization.renderVisualization(containerId, state)`
- `TemplateLibrary.loadTemplates()`
- `Export.downloadHTML(state, filename)`

---

## 📱 Mobile Responsive

✅ Desktop (1440px+) - Full two-panel layout
✅ Tablet (768px-1439px) - Stacked layout
✅ Mobile (<768px) - Single panel with tabs

---

## 🐛 Troubleshooting

**Data not saving?**
- Enable LocalStorage in browser settings
- Use JSON export as backup

**Suggestions not showing?**
- Complete the current step with 20+ characters

**Export file blank?**
- Ensure Step 1 (Problem) is completed
- Check browser console for errors (F12)

**Templates won't load?**
- Check `data/templates.json` location
- Manually enter template data as fallback

---

## 🎓 What is LFA?

A Logical Framework Approach (LFA) is a systematic planning tool that helps organizations:
- **Define** the core problem
- **Design** realistic, measurable outcomes
- **Develop** interventions to create those outcomes
- **Identify** key stakeholders and roles
- **Specify** practice changes needed
- **Measure** progress through indicators

Perfect for NGOs, school networks, and educational programs.

---

## 📚 Learning Resources

- [Shikshagraha Platform](https://www.shikshagraha.org)
- [Theory of Change Workbook](https://www.theoryofchange.org)
- [Results-Based Management Guide](https://www.unfpa.org)

---

## 📄 License

MIT License - Use freely for educational purposes

---

## 🙏 Acknowledgments

Built for the **Shikshagraha hackathon** to support 150+ educational organizations in India designing impactful programs using the Logical Framework approach.

**Made with ❤️ for education**

---

**Version**: 1.0.0 (Production Ready)
**Status**: ✅ Complete & Tested
**Last Updated**: January 2025

- **Map stakeholders** at different system levels
- **Specify practice changes** stakeholders need to make
- **Select indicators** to measure impact

## ✨ Key Features

✅ **6-Step Wizard** - Guided step-by-step design  
✅ **Logic Validation** - Real-time framework coherence checks  
✅ **Theory of Change Diagram** - SVG flow visualization  
✅ **Gamification** - 8 badges, progress tracking, motivation  
✅ **AI Suggestions** - Context-aware tips at each step  
✅ **3 Pre-built Templates** - FLN, Leadership, Inclusive Education  
✅ **Stakeholder Mapping** - Visual stakeholder selection  
✅ **Live Preview** - Real-time framework updates  
✅ **Multi-format Export** - HTML, JSON, CSV  
✅ **Auto-save** - localStorage persistence  

## 📁 Project Structure

```
lfa-builder/
├── index.html              # Main app
├── css/style.css          # Modern dark theme styling
├── js/
│   ├── app.js             # Core logic & initialization
│   ├── validation.js      # Logic validation system
│   ├── gamification.js    # Badge & progress system
│   ├── visualization.js   # Theory of Change diagrams
│   ├── templates.js       # Template library
│   ├── ai.js             # AI suggestions
│   └── export.js         # Export functionality
├── data/templates.json    # Pre-built templates
└── README.md             # Documentation
```

## 🎮 6-Step Design Process

1. **Problem** - Define the core challenge
2. **Outcomes** - Student-level changes you want
3. **Approach** - Intervention methodology
4. **Stakeholders** - Key actors involved
5. **Practice Changes** - Specific behavioral shifts
6. **Indicators** - How to measure progress

## 🏆 Gamification

Earn 8 badges as you build:
- 🚀 Getting Started
- 🎯 Problem Solver
- 👁️ Visionary
- 🧠 Strategist
- 🔗 Connector
- ✨ Change Maker
- 📊 Measurer
- 🏆 LFA Master

## 📚 Templates Included

1. **FLN** - Foundational Literacy & Numeracy
2. **Leadership** - School Leadership & Management
3. **Inclusive** - Inclusive Education

## 💾 Auto-Save & Data

All work is automatically saved to your browser's localStorage. Pick up where you left off anytime.

## 📤 Export Options

- **HTML** - Professional print-ready document
- **JSON** - Machine-readable with validation results
- **CSV** - Spreadsheet-compatible format

## 🚀 Quick Start

1. Open `index.html` in a modern browser
2. Click "📚 Use Template" to start
3. Fill in each of the 6 steps
4. Watch your framework build in real-time
5. Validate and export when complete

## ✅ Validation System

The app validates:
- Problem clarity (20+ chars)
- Outcomes (1-5 recommended)
- Approach coherence
- Stakeholder selection (2+ required)
- Practice change mapping
- Indicator coverage

Warnings suggest improvements; errors block completion.

## 🎨 Design

- Dark theme with glassmorphism
- Smooth animations and transitions
- Responsive layout (desktop & mobile)
- Cyan/blue gradient accents
- 60fps performance

## 🔧 Tech Stack

- HTML5, CSS3, Vanilla JavaScript
- No external dependencies
- localStorage for persistence
- SVG for visualizations
- ~150KB total (uncompressed)

## 💡 Use Cases

✓ Design new programs  
✓ Refine existing programs  
✓ Create proposal logic for funders  
✓ Train teams on program design  
✓ Build Theory of Change documents  
✓ Align multi-stakeholder programs  

## 🤝 Built For

Organizations working to improve education in India:
- NGOs & CSOs
- Program managers
- M&E teams  
- Implementation leads
- Funders seeking clarity

## 📋 Data Structure

Each framework includes:
- Problem statement
- Student-level outcomes (array)
- Intervention approach
- Stakeholder mapping
- Practice changes (array)
- Outcome indicators (array)
- Validation status
- Timestamp

## 🎯 Goals

- Reduce time to create LFA by 60%
- Democratize program design skills
- Improve consistency across organizations
- Reduce consultant dependency
- Scale design thinking in education sector

## 📝 Example

**Problem:** Grade 1-2 students lack reading fluency due to inconsistent phonics instruction.

**Outcomes:** Students demonstrate fluency; students master numeracy.

**Approach:** Evidence-based instruction via trained teachers, structured materials, diagnostics.

**Stakeholders:** Teachers, Leaders, Resource Persons, District Officials.

**Practice Changes:** Daily phonics lessons, diagnostic assessments, differentiated instruction.

**Indicators:** % meeting benchmarks, fidelity scores, observation checklists.

---

**Design with clarity. Implement with confidence.** 🚀