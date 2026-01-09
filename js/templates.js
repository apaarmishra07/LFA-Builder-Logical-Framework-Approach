// Template library system
const TemplateLibrary = {
  templates: [],

  async loadTemplates() {
    try {
      const response = await fetch('data/templates.json')
      const data = await response.json()
      this.templates = data.templates
    } catch (e) {
      console.warn('Could not load templates', e)
      // Fallback templates
      this.templates = [
        {
          id: 'blank',
          name: 'Blank Canvas',
          description: 'Start from scratch',
          icon: '📝'
        }
      ]
    }
  },

  getTemplate(id) {
    return this.templates.find(t => t.id === id)
  },

  applyTemplate(templateId, state) {
    const template = this.getTemplate(templateId)
    if (!template || !template.data) return state

    return {
      ...state,
      problem: template.data.problem || state.problem,
      outcomes: template.data.outcomes || state.outcomes,
      approach: template.data.approach || state.approach,
      stakeholders: template.data.stakeholders || state.stakeholders,
      practiceChanges: template.data.practiceChanges || state.practiceChanges,
      indicators: template.data.indicators || state.indicators
    }
  },

  renderTemplateLibrary() {
    let html = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:16px 0">'
    
    this.templates.forEach(t => {
      html += `
        <div style="padding:16px;background:linear-gradient(135deg,rgba(30,41,59,0.4),rgba(15,23,42,0.2));border:1px solid rgba(6,182,212,0.2);border-radius:12px;cursor:pointer;transition:all 0.3s" 
             onclick="TemplateLibrary.selectTemplate('${t.id}')" 
             onmouseover="this.style.borderColor='#06b6d4';this.style.boxShadow='0 0 15px rgba(6,182,212,0.3)'"
             onmouseout="this.style.borderColor='rgba(6,182,212,0.2)';this.style.boxShadow='none'">
          <div style="font-size:32px;margin-bottom:8px">${t.icon}</div>
          <div style="font-weight:700;color:#a5f3fc;margin-bottom:6px">${t.name}</div>
          <div style="font-size:12px;color:#cbd5e1">${t.description}</div>
        </div>
      `
    })
    
    html += '</div>'
    return html
  },

  selectTemplate(templateId) {
    const template = this.getTemplate(templateId)
    if (!template || !template.data) return

    // Apply template
    state = TemplateLibrary.applyTemplate(templateId, state)
    
    // Close modal
    document.getElementById('templateModal').classList.remove('active')
    
    // Update UI
    init()
    
    // Show confirmation
    alert(`✨ Template "${template.name}" applied! Review and customize to your context.`)
  }
}
