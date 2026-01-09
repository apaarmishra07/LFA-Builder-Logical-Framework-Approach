// AI-assisted suggestions engine
const AIAssistant = {
  isLoading: false,

  async getSuggestions(state, step) {
    // Get context-aware suggestions based on step and current data
    const suggestions = Validation.getSuggestionsForStep(state, step)
    return suggestions
  },

  generateSuggestionText(field, currentValue, state) {
    const suggestions = {
      problem: [
        'Start with the observable challenge (What do students struggle with?)',
        'Include who is affected and the scale of the problem',
        'Link to educational outcomes or system inefficiencies'
      ],
      outcomes: [
        'Make it student-focused and measurable',
        'Use action verbs: demonstrate, achieve, master',
        'Avoid describing activities; focus on the change for students'
      ],
      approach: [
        'Describe the methodology or program model',
        'Explain how this approach will create the outcomes',
        'Include key activities and mechanisms'
      ],
      practiceChanges: [
        'Be specific about behavioral changes',
        'Link to the stakeholders involved',
        'Make it observable and trackable'
      ],
      indicators: [
        'Create SMART indicators (Specific, Measurable, Achievable, Relevant, Time-bound)',
        'Mix output (completed activities) and outcome (change achieved) indicators',
        'Include quantitative and qualitative measures'
      ]
    }

    return suggestions[field] || []
  },

  async generateContextAwareSuggestion(field, state) {
    // Simulate AI suggestion based on context
    const contextMap = {
      problem: () => {
        if (state.problem) return null
        return '💡 Tip: Start by identifying a specific teaching or learning challenge in your context.'
      },
      outcomes: () => {
        if (state.outcomes.length >= 2) return null
        const problem = state.problem ? state.problem.substring(0, 40) : 'the problem'
        return `💡 Based on "${problem}...", consider outcomes like improved student competency or confidence.`
      },
      approach: () => {
        if (state.approach) return null
        const outcomes = state.outcomes.length > 0 ? state.outcomes[0].substring(0, 30) : 'outcomes'
        return `💡 To achieve "${outcomes}...", what methodology will work best in your context?`
      },
      practiceChanges: () => {
        if (state.practiceChanges.length >= 2) return null
        if (state.stakeholders.length > 0) {
          return `💡 For each stakeholder (${state.stakeholders[0]}, etc.), what practice shifts are needed?`
        }
        return '💡 Tip: Define specific, observable behaviors that stakeholders should start doing differently.'
      },
      indicators: () => {
        if (state.indicators.length >= 3) return null
        if (state.outcomes.length > 0) {
          return `💡 How will you measure if "${state.outcomes[0].substring(0, 25)}..." is happening?`
        }
        return '💡 Tip: Create 2-3 indicators per outcome. Mix % metrics and quality checks.'
      }
    }

    return contextMap[field]?.() || null
  },

  renderSuggestionBox(step, state) {
    const stepFieldMap = {
      1: 'problem',
      2: 'outcomes',
      3: 'approach',
      4: 'stakeholders',
      5: 'practiceChanges',
      6: 'indicators'
    }
    const field = stepFieldMap[step] || 'problem'
    const suggestion = this.generateContextAwareSuggestion(field, state)
    if (!suggestion) return ''

    return `<div class="validation-alert validation-warning" style="margin:12px 0">${suggestion}</div>`
  }
}
