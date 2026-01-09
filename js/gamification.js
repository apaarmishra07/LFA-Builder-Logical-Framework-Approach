// Gamification system
const Gamification = {
  badgeList: [
    { id: 'starter', name: 'Getting Started', icon: '🚀', condition: (state) => state.step >= 1 },
    { id: 'problem_solver', name: 'Problem Solver', icon: '🎯', condition: (state) => state.problem && state.problem.length >= 20 },
    { id: 'visionary', name: 'Visionary', icon: '👁️', condition: (state) => state.outcomes && state.outcomes.length >= 2 },
    { id: 'strategist', name: 'Strategist', icon: '🧠', condition: (state) => state.approach && state.approach.length >= 20 },
    { id: 'connector', name: 'Connector', icon: '🔗', condition: (state) => state.stakeholders && state.stakeholders.length >= 3 },
    { id: 'change_maker', name: 'Change Maker', icon: '✨', condition: (state) => state.practiceChanges && state.practiceChanges.length >= 3 },
    { id: 'measurer', name: 'Measurer', icon: '📊', condition: (state) => state.indicators && state.indicators.length >= 3 },
    { id: 'lfa_master', name: 'LFA Master', icon: '🏆', condition: (state) => {
      const validation = Validation.validate(state)
      return validation.isValid && state.step === 6
    } }
  ],

  getEarnedBadges(state) {
    return this.badgeList.filter(badge => badge.condition(state))
  },

  getProgressPercentage(state) {
    const maxPoints = 8
    const earned = this.getEarnedBadges(state).length
    return Math.round((earned / maxPoints) * 100)
  },

  getNextMilestone(state) {
    const earned = this.getEarnedBadges(state)
    const next = this.badgeList.find(b => !earned.find(e => e.id === b.id))
    return next
  },

  renderBadgesHTML(state) {
    const earned = this.getEarnedBadges(state)
    let html = '<div class="badges">'
    
    this.badgeList.forEach(badge => {
      const isEarned = earned.find(b => b.id === badge.id)
      html += `<div class="badge ${!isEarned ? 'locked' : ''}" title="${badge.name}">${badge.icon} ${badge.name}</div>`
    })
    
    html += '</div>'
    return html
  },

  getMotivationalMessage(state) {
    const progress = this.getProgressPercentage(state)
    const messages = {
      0: '🌟 Begin your LFA journey!',
      25: '✨ Great start! Keep building...',
      50: '🎯 Halfway there! You\'re creating clarity...',
      75: '🚀 Almost done! Your framework is coming together...',
      100: '🏆 Congratulations! Your LFA is complete!'
    }
    
    const key = Math.floor(progress / 25) * 25
    return messages[key] || 'Keep going!'
  }
}
