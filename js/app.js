/* LFA Builder - Main Application Logic */

const TOTAL = 6
const stateKey = 'lfa_builder_state_v1'

// Global state
let state = {
  step: 1,
  problem: '',
  outcomes: [],
  approach: '',
  stakeholders: [],
  practiceChanges: [],
  indicators: []
}

// DOM Elements
const progressBar = document.getElementById('progressBar')
const currentStepEl = document.getElementById('currentStep')
const nextBtn = document.getElementById('nextBtn')
const backBtn = document.getElementById('backBtn')
const resetBtn = document.getElementById('resetBtn')
const finishBtn = document.getElementById('finishBtn')
const templateBtn = document.getElementById('templateBtn')
const vizBtn = document.getElementById('vizBtn')
const validateBtn = document.getElementById('validateBtn')

// Input elements
const problem = document.getElementById('problem')
const approach = document.getElementById('approach')
const outcomesList = document.getElementById('outcomes')
const outcomeInput = document.getElementById('outcomeInput')
const addOutcomeBtn = document.getElementById('addOutcome')
const stakeholdersWrap = document.getElementById('stakeholdersWrap')
const practicesList = document.getElementById('practices')
const practiceInput = document.getElementById('practiceInput')
const addPracticeBtn = document.getElementById('addPractice')
const indWrap = document.getElementById('indWrap')
const selectedIndicators = document.getElementById('selectedIndicators')
const indicatorInput = document.getElementById('indicatorInput')
const addIndicatorBtn = document.getElementById('addIndicator')

// Preview elements
const p_problem = document.getElementById('p_problem')
const p_outcomes = document.getElementById('p_outcomes')
const p_approach = document.getElementById('p_approach')
const p_stakeholders = document.getElementById('p_stakeholders')
const p_practices = document.getElementById('p_practices')
const p_indicators = document.getElementById('p_indicators')
const badgesContainer = document.getElementById('badgesContainer')
const motivationText = document.getElementById('motivationText')

const sampleStakeholders = [
  'School leadership','Teachers','Students','Parents/Guardians','Local education authority','Community organizations','Cluster Resource Persons','Block Education Officer'
]

const sampleIndicators = [
  'Attendance rate','Passing rate','Literacy scores','Student engagement index','Teacher training hours',
  'Lesson implementation fidelity','School improvement plan completion','Student confidence scores'
]

// ======================
// CORE FUNCTIONS
// ======================

function showStep(n) {
  state.step = n
  // remove active/animation classes from steps
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active', 'enter-anim'))
  const activeEl = document.getElementById('step-' + n)
  if (activeEl) {
    activeEl.classList.add('active', 'enter-anim')
    // cleanup after animation so it can be replayed
    activeEl.addEventListener('animationend', () => activeEl.classList.remove('enter-anim'), { once: true })
    // ensure focus at top of step for smaller screens
    activeEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  currentStepEl.textContent = n
  // animate progress bar smoothly
  progressBar.style.width = Math.round((n - 1) / (TOTAL - 1) * 100) + '%'
  backBtn.disabled = (n === 1)
  nextBtn.textContent = n === TOTAL ? 'Save & Export' : 'Next'
  saveState()
  updateUI()
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey)
    if (raw) {
      Object.assign(state, JSON.parse(raw))
      // sanitize basic types
      if (!Array.isArray(state.outcomes)) state.outcomes = []
      if (!Array.isArray(state.stakeholders)) state.stakeholders = []
      if (!Array.isArray(state.practiceChanges)) state.practiceChanges = []
      if (!Array.isArray(state.indicators)) state.indicators = []
    }
  } catch (e) {
    console.warn('Could not load state', e)
  }
}

function firstIncompleteStepFor(stateObj) {
  // Returns the first step number that is incomplete (user should be taken here)
  // Step order: 1 problem, 2 outcomes, 3 approach, 4 stakeholders, 5 practices, 6 indicators
  if (!stateObj.problem || stateObj.problem.toString().trim().length === 0) return 1
  if (!Array.isArray(stateObj.outcomes) || stateObj.outcomes.length === 0) return 2
  if (!stateObj.approach || stateObj.approach.toString().trim().length === 0) return 3
  if (!Array.isArray(stateObj.stakeholders) || stateObj.stakeholders.length === 0) return 4
  if (!Array.isArray(stateObj.practiceChanges) || stateObj.practiceChanges.length === 0) return 5
  if (!Array.isArray(stateObj.indicators) || stateObj.indicators.length === 0) return 6
  return 6
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(state))
  updatePreview()
  updateGamification()
  updateSuggestions()
}

// ======================
// TEXT UTILITIES
// ======================

function escapeHtml(s) {
  return (s + '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

// ======================
// OUTCOMES MANAGEMENT
// ======================

function renderOutcomes() {
  outcomesList.innerHTML = ''
  state.outcomes.forEach((o, idx) => {
    const li = document.createElement('li')
    li.innerHTML = `<span>${escapeHtml(o)}</span><div><button class="secondary" data-i="${idx}">Del</button></div>`
    outcomesList.appendChild(li)
  })
}

function addOutcome() {
  const v = outcomeInput.value.trim()
  if (!v) return
  state.outcomes.push(v)
  outcomeInput.value = ''
  renderOutcomes()
  saveState()
}

// ======================
// PRACTICES MANAGEMENT
// ======================

function renderPractices() {
  practicesList.innerHTML = ''
  state.practiceChanges.forEach((p, idx) => {
    const li = document.createElement('li')
    li.innerHTML = `<span>${escapeHtml(p)}</span><div><button class="secondary" data-p="${idx}">Del</button></div>`
    practicesList.appendChild(li)
  })
}

function addPractice() {
  const v = practiceInput.value.trim()
  if (!v) return
  state.practiceChanges.push(v)
  practiceInput.value = ''
  renderPractices()
  saveState()
}

// ======================
// INDICATORS MANAGEMENT
// ======================

function renderIndicatorsChoices() {
  indWrap.innerHTML = ''
  const container = document.createElement('div')
  sampleIndicators.forEach(label => {
    const wrapper = document.createElement('div')
    wrapper.style.margin = '6px 0'
    wrapper.innerHTML = `<label><input type="checkbox" data-label="${escapeHtml(label)}"> ${escapeHtml(label)}</label>`
    container.appendChild(wrapper)
  })
  indWrap.appendChild(container)
  
  indWrap.querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', () => {
      const label = cb.dataset.label
      if (cb.checked) {
        if (!state.indicators.includes(label)) state.indicators.push(label)
      } else {
        state.indicators = state.indicators.filter(i => i !== label)
      }
      renderSelectedIndicators()
      saveState()
    })
  })
  renderSelectedIndicators()
}

function renderSelectedIndicators() {
  selectedIndicators.innerHTML = ''
  state.indicators.forEach((ind, idx) => {
    const li = document.createElement('li')
    li.innerHTML = `<span>${escapeHtml(ind)}</span><div><button class="secondary" data-ind="${idx}">Del</button></div>`
    selectedIndicators.appendChild(li)
  })
}

function addIndicator() {
  const v = indicatorInput.value.trim()
  if (!v) return
  if (!state.indicators.includes(v)) state.indicators.push(v)
  indicatorInput.value = ''
  renderSelectedIndicators()
  saveState()
}

// ======================
// STAKEHOLDERS MANAGEMENT
// ======================

function renderStakeholders() {
  stakeholdersWrap.innerHTML = ''
  sampleStakeholders.forEach(s => {
    const el = document.createElement('div')
    el.style.margin = '8px 0'
    el.innerHTML = `<label><input type="checkbox" data-stk="${escapeHtml(s)}"> ${escapeHtml(s)}</label>`
    stakeholdersWrap.appendChild(el)
  })
  
  stakeholdersWrap.querySelectorAll('input[type=checkbox]').forEach(cb => {
    cb.addEventListener('change', () => {
      const s = cb.dataset.stk
      if (cb.checked) {
        if (!state.stakeholders.includes(s)) state.stakeholders.push(s)
      } else {
        state.stakeholders = state.stakeholders.filter(x => x !== s)
      }
      saveState()
    })
  })
  
  setTimeout(() => {
    stakeholdersWrap.querySelectorAll('input[type=checkbox]').forEach(cb => {
      cb.checked = state.stakeholders.includes(cb.dataset.stk)
    })
  }, 10)
}

// ======================
// PREVIEW & UI UPDATES
// ======================

function updatePreview() {
  p_problem.textContent = state.problem || '—'
  p_approach.textContent = state.approach || '—'
  p_outcomes.innerHTML = state.outcomes.length ? 
    state.outcomes.map(o => `<div class="chip">${escapeHtml(o)}</div>`).join('') : '—'
  p_practices.innerHTML = state.practiceChanges.length ? 
    state.practiceChanges.map(p => `<div class="chip">${escapeHtml(p)}</div>`).join('') : '—'
  p_stakeholders.innerHTML = state.stakeholders.length ? 
    state.stakeholders.map(s => `<div class="chip">${escapeHtml(s)}</div>`).join('') : '—'
  p_indicators.innerHTML = state.indicators.length ? 
    state.indicators.map(i => `<div class="chip">${escapeHtml(i)}</div>`).join('') : '—'
}

function updateGamification() {
  if (badgesContainer) {
    badgesContainer.innerHTML = Gamification.renderBadgesHTML(state)
    // add pop animation to new badges and chips
    const kids = badgesContainer.querySelectorAll('.badge, .chip')
    kids.forEach((k, i) => {
      // stagger
      setTimeout(() => {
        k.classList.add('pop')
        k.addEventListener('animationend', () => k.classList.remove('pop'), { once: true })
      }, i * 80)
    })
  }
  if (motivationText) {
    motivationText.textContent = Gamification.getMotivationalMessage(state)
  }
}

function updateSuggestions() {
  const suggestionBoxId = 'suggestion-' + state.step
  const suggestionEl = document.getElementById(suggestionBoxId)
  if (suggestionEl) {
    const suggestions = AIAssistant.renderSuggestionBox(state.step, state)
    suggestionEl.innerHTML = suggestions
  }
}

function updateUI() {
  updatePreview()
  updateGamification()
  updateSuggestions()
  Visualization.renderVisualization('vizContainer', state)
  updateMapping()
}

// ======================
// OUTCOME-INDICATOR MAPPING
// ======================

function updateMapping() {
  const mappingContainer = document.getElementById('mappingContainer')
  if (!mappingContainer) return
  
  if (!state.outcomes.length || !state.indicators.length) {
    mappingContainer.innerHTML = '<div class="muted" style="padding:12px;text-align:center;font-size:13px">Add outcomes and indicators to see mapping</div>'
    return
  }
  
  let html = '<div style="font-size:12px">'
  html += '<h4 style="margin:0 0 12px;color:#a5f3fc">Outcomes & Indicators Coverage</h4>'
  html += '<table style="width:100%;border-collapse:collapse;font-size:11px">'
  html += '<tr style="background:rgba(100,150,200,0.1);border-bottom:1px solid rgba(100,150,200,0.2)">'
  html += '<th style="text-align:left;padding:8px;font-weight:600">Outcome</th>'
  html += '<th style="padding:8px;text-align:center;font-size:10px">Indicators</th>'
  html += '</tr>'
  
  state.outcomes.forEach((outcome, idx) => {
    // Suggest related indicators based on keyword matching
    const outcomeWords = outcome.toLowerCase().split(/\s+/)
    const relevantIndicators = state.indicators.filter(ind => {
      const indWords = ind.toLowerCase().split(/\s+/)
      return outcomeWords.some(w => indWords.some(iw => iw.includes(w) || w.includes(iw)))
    })
    
    const coverage = relevantIndicators.length
    const statusEmoji = coverage >= 2 ? '✅' : coverage === 1 ? '⚠️' : '❌'
    
    html += `<tr style="border-bottom:1px solid rgba(100,150,200,0.1);background:${idx % 2 === 0 ? 'transparent' : 'rgba(100,150,200,0.05)'}">`
    html += `<td style="padding:8px;max-width:180px;word-wrap:break-word"><span style="font-size:10px;opacity:0.7">${escapeHtml(outcome.substring(0, 50))}${outcome.length > 50 ? '...' : ''}</span></td>`
    html += `<td style="padding:8px;text-align:center"><span title="${coverage} indicators">${statusEmoji} ${coverage}</span></td>`
    html += `</tr>`
    
    if (relevantIndicators.length > 0) {
      html += `<tr style="background:rgba(100,150,200,0.05);display:none"><td colspan="2" style="padding:6px 8px;font-size:10px;color:#94a3b8">📍 ${relevantIndicators.map(i => escapeHtml(i.substring(0,30))).join(', ')}</td></tr>`
    }
  })
  
  html += '</table>'
  html += '<div style="margin-top:12px;padding:8px;background:rgba(100,150,200,0.1);border-radius:4px;font-size:11px;color:#94a3b8">'
  html += '<strong>Legend:</strong> ✅ = 2+ indicators | ⚠️ = 1 indicator | ❌ = No indicators'
  html += '</div></div>'
  
  mappingContainer.innerHTML = html
}

// ======================
// EVENT LISTENERS
// ======================

let navigationLocked = false

function wireEventListeners() {
  // Navigation
  nextBtn.addEventListener('click', (e) => {
    if (navigationLocked) return
    
    // Check if current step is valid before allowing next
    const validation = Validation.validate(state)
    const currentStepErrors = validation.errors.filter(err => err.step === state.step)
    
    if (currentStepErrors.length > 0) {
      alert('⚠️ Please complete this step before continuing:\n\n' + currentStepErrors.map(e => e.message).join('\n'))
      return
    }
    
    navigationLocked = true
    setTimeout(() => { navigationLocked = false }, 300)
    
    if (state.step < TOTAL) {
      showStep(state.step + 1)
    } else {
      alert('✨ Your LFA is complete! Now exporting...')
      Export.downloadHTML(state, 'my-lfa-framework.html')
    }
  })
  
  backBtn.addEventListener('click', (e) => {
    if (navigationLocked) return
    navigationLocked = true
    setTimeout(() => { navigationLocked = false }, 300)
    
    if (state.step > 1) showStep(state.step - 1)
  })
  
  resetBtn.addEventListener('click', () => {
    if (confirm('Reset all data?')) {
      localStorage.removeItem(stateKey)
      state = {step:1,problem:'',outcomes:[],approach:'',stakeholders:[],practiceChanges:[],indicators:[]}
      init()
    }
  })
  
  // Test data button
  const testDataBtn = document.getElementById('testDataBtn')
  if (testDataBtn) {
    testDataBtn.addEventListener('click', () => {
      if (confirm('Load test data? This will replace current data.')) {
        loadTestData()
      }
    })
  }
  
  finishBtn.addEventListener('click', () => {
    alert('✨ Framework saved! Export to review with your team.')
  })
  
  // Template button
  if (templateBtn) {
    templateBtn.addEventListener('click', () => {
      document.getElementById('templateModal').classList.add('active')
    })
  }
  
  // Visualization button
  if (vizBtn) {
    vizBtn.addEventListener('click', () => {
      const modal = document.getElementById('vizModal')
      if (modal) {
        modal.classList.add('active')
        // Render visualization in modal
        setTimeout(() => {
          Visualization.renderVisualization('vizContainer2', state)
        }, 100)
      }
    })
  }
  
  // Validation button
  if (validateBtn) {
    validateBtn.addEventListener('click', () => {
      const validation = Validation.validate(state)
      let msg = validation.isValid ? '✓ LFA is logically complete!' : '⚠️ Issues found:'
      validation.errors.forEach(e => {
        msg += '\n- Step ' + e.step + ': ' + e.message
      })
      alert(msg)
    })
  }
  
  // Problem & Approach
  problem.addEventListener('input', () => {
    state.problem = problem.value
    saveState()
  })
  approach.addEventListener('input', () => {
    state.approach = approach.value
    saveState()
  })
  
  // Outcomes
  addOutcomeBtn.addEventListener('click', addOutcome)
  outcomeInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addOutcome() }
  })
  outcomesList.addEventListener('click', e => {
    if (e.target.matches('button.secondary')) {
      const i = +e.target.dataset.i
      state.outcomes.splice(i, 1)
      renderOutcomes()
      saveState()
    }
  })
  
  // Practices
  addPracticeBtn.addEventListener('click', addPractice)
  practiceInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addPractice() }
  })
  practicesList.addEventListener('click', e => {
    if (e.target.matches('button.secondary')) {
      const i = +e.target.dataset.p
      state.practiceChanges.splice(i, 1)
      renderPractices()
      saveState()
    }
  })
  
  // Indicators
  addIndicatorBtn.addEventListener('click', addIndicator)
  indicatorInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); addIndicator() }
  })
  selectedIndicators.addEventListener('click', e => {
    if (e.target.matches('button.secondary')) {
      const i = +e.target.dataset.ind
      state.indicators.splice(i, 1)
      renderSelectedIndicators()
      saveState()
    }
  })
  
  // Import JSON button
  const importBtn = document.getElementById('importBtn')
  const importJson = document.getElementById('importJson')
  if (importBtn) {
    importBtn.addEventListener('click', () => importJson.click())
  }
  if (importJson) {
    importJson.addEventListener('change', (e) => {
      const file = e.target.files[0]
      if (!file) return
      
      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const imported = JSON.parse(event.target.result)
          
          // Validate structure
          const required = ['problem', 'outcomes', 'approach', 'stakeholders', 'practiceChanges', 'indicators']
          const missing = required.filter(key => !(key in imported))
          if (missing.length > 0) {
            alert('❌ Invalid file format. Missing: ' + missing.join(', '))
            return
          }
          
          // Merge imported data
          Object.assign(state, imported)
          state.step = 1  // Reset to step 1 after import
          
          // Save and update UI
          localStorage.setItem(stateKey, JSON.stringify(state))
          renderOutcomes()
          renderPractices()
          renderSelectedIndicators()
          renderStakeholders()
          problem.value = state.problem
          approach.value = state.approach
          updateUI()
          showStep(1)
          
          alert('✅ Framework imported successfully!')
        } catch (err) {
          alert('❌ Error parsing file: ' + err.message)
        }
      }
      reader.readAsText(file)
    })
  }
  
  // Export buttons
  const exportHtmlBtn = document.getElementById('exportHtml')
  const exportJsonBtn = document.getElementById('exportJson')
  const exportCsvBtn = document.getElementById('exportCsv')
  
  if (exportHtmlBtn) exportHtmlBtn.addEventListener('click', () => Export.downloadHTML(state))
  if (exportJsonBtn) exportJsonBtn.addEventListener('click', () => Export.downloadJSON(state))
  if (exportCsvBtn) exportCsvBtn.addEventListener('click', () => Export.downloadCSV(state))
  
  // Modal closes
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('.modal').classList.remove('active')
    })
  })
}

// ======================
// INITIALIZATION
// ======================

function loadTestData() {
  state = {
    step: 1,
    problem: 'Many students in grades 1-2 complete school without foundational reading and numeracy skills, leading to poor academic outcomes and reduced future opportunities. This is due to inconsistent phonics instruction, limited teacher preparation, and lack of diagnostic assessments.',
    outcomes: [
      'Students demonstrate grade-appropriate reading fluency and comprehension',
      'Students master foundational numeracy concepts and problem-solving',
      'Students develop confidence and positive attitudes towards learning'
    ],
    approach: 'Intensive, evidence-based reading and math instruction through structured lesson plans, diagnostic assessments every 2 weeks, targeted small-group interventions, and monthly teacher professional development sessions focusing on phonics, decoding, and numeracy pedagogy.',
    stakeholders: [
      'Teachers',
      'School leadership',
      'Students',
      'Parents/Guardians',
      'Cluster Resource Persons',
      'District Education Officer'
    ],
    practiceChanges: [
      'Teachers conduct daily 60-minute structured phonics and numeracy lessons using standardized materials',
      'Teachers use bi-weekly diagnostic assessments to differentiate instruction and provide targeted support',
      'School leaders allocate and protect dedicated time blocks for foundational literacy and numeracy',
      'Cluster Resource Persons provide bi-monthly teacher coaching visits and instructional support',
      'Parents engage in daily 15-minute home reading and math practice with children'
    ],
    indicators: [
      '% of Grade 1 students achieving 60+ words per minute reading fluency benchmark',
      '% of Grade 2 students achieving 80+ words per minute reading fluency benchmark',
      '% of students demonstrating phonemic awareness mastery',
      'Teacher implementation fidelity score (lesson delivery quality observation)',
      'Attendance rate in teacher professional development sessions',
      'Parent engagement in home learning activities (survey)',
      'Student confidence and motivation index (pre/post assessment)'
    ]
  }
  localStorage.setItem(stateKey, JSON.stringify(state))
  init()
}

function init() {
  loadState()
  
  // Populate inputs
  problem.value = state.problem
  approach.value = state.approach
  
  // Render lists
  renderOutcomes()
  renderPractices()
  renderIndicatorsChoices()
  renderStakeholders()
  
  // Load templates
  TemplateLibrary.loadTemplates().then(() => {
    const templateLibraryHtml = TemplateLibrary.renderTemplateLibrary()
    const templateContent = document.getElementById('templateContent')
    if (templateContent) templateContent.innerHTML = templateLibraryHtml
  })
  
  // Wire events
  wireEventListeners()
  
  // Show initial step - remember last step if saved, otherwise start at 1
  // Compute the first incomplete step and open there so users resume at the next actionable item.
  const firstIncomplete = firstIncompleteStepFor(state)
  // If user had a saved step and it is earlier than the first incomplete, respect it; otherwise open firstIncomplete
  let openStep = firstIncomplete
  if (state.step && Number.isInteger(state.step) && state.step >= 1 && state.step <= TOTAL && state.step < firstIncomplete) {
    openStep = state.step
  }
  // If there's no meaningful content, ensure a clean start at step 1
  if (firstIncomplete === 1) state.step = 1

  showStep(openStep)
  updateUI()
}

// Start on DOM ready
document.addEventListener('DOMContentLoaded', init)
