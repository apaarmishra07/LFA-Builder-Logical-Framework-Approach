// Theory of Change Visualization
const Visualization = {
  
  drawTheoryOfChange(state) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('viewBox', '0 0 1200 400')
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet')
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
    
    // Background
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    bg.setAttribute('width', '1200')
    bg.setAttribute('height', '400')
    bg.setAttribute('fill', 'transparent')
    svg.appendChild(bg)
    
    // Define styles
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
    style.textContent = `
      .toc-box { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; text-anchor: middle; }
      .toc-arrow { stroke: #06b6d4; stroke-width: 2; fill: none; marker-end: url(#arrowhead); }
      .toc-label { font-size: 10px; fill: #a5f3fc; }
    `
    defs.appendChild(style)
    
    // Arrow marker
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker')
    marker.setAttribute('id', 'arrowhead')
    marker.setAttribute('markerWidth', '12')
    marker.setAttribute('markerHeight', '12')
    marker.setAttribute('refX', '10')
    marker.setAttribute('refY', '3')
    marker.setAttribute('orient', 'auto')
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon')
    polygon.setAttribute('points', '0 0, 12 3, 0 6')
    polygon.setAttribute('fill', '#06b6d4')
    marker.appendChild(polygon)
    defs.appendChild(marker)
    
    svg.appendChild(defs)
    
    // Helper function to create boxes
    const createBox = (x, y, width, height, text, color) => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g')
      
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
      rect.setAttribute('x', x)
      rect.setAttribute('y', y)
      rect.setAttribute('width', width)
      rect.setAttribute('height', height)
      rect.setAttribute('rx', '8')
      rect.setAttribute('fill', color)
      rect.setAttribute('stroke', '#06b6d4')
      rect.setAttribute('stroke-width', '3')
      g.appendChild(rect)
      
      const textEl = document.createElementNS('http://www.w3.org/2000/svg', 'text')
      textEl.setAttribute('x', x + width / 2)
      textEl.setAttribute('y', y + height / 2)
      textEl.setAttribute('fill', '#e2e8f0')
      textEl.setAttribute('font-size', '14px')
      textEl.setAttribute('font-weight', '700')
      textEl.setAttribute('text-anchor', 'middle')
      textEl.setAttribute('dominant-baseline', 'middle')
      textEl.setAttribute('class', 'toc-box')
      textEl.setAttribute('dominant-baseline', 'middle')
      
      // Break text into lines
      const words = text.split(' ')
      let line = ''
      let lineNum = 0
      words.forEach((word, i) => {
        if ((line + word).length > 12) {
          const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
          tspan.setAttribute('x', x + width / 2)
          tspan.setAttribute('dy', lineNum === 0 ? 0 : '1.2em')
          tspan.textContent = line.trim()
          textEl.appendChild(tspan)
          line = word
          lineNum++
        } else {
          line += ' ' + word
        }
      })
      if (line) {
        const tspan = document.createElementNS('http://www.w3.org/2000/svg', 'tspan')
        tspan.setAttribute('x', x + width / 2)
        tspan.setAttribute('dy', lineNum === 0 ? 0 : '1.2em')
        tspan.textContent = line.trim()
        textEl.appendChild(tspan)
      }
      
      g.appendChild(textEl)
      return g
    }
    
    // Helper function to create arrows
    const createArrow = (x1, y1, x2, y2, label) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
      path.setAttribute('d', `M ${x1} ${y1} L ${x2} ${y2}`)
      path.setAttribute('stroke', '#06b6d4')
      path.setAttribute('stroke-width', '3')
      path.setAttribute('fill', 'none')
      path.setAttribute('marker-end', 'url(#arrowhead)')
      svg.appendChild(path)
      
      if (label && label.length > 0) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
        text.setAttribute('x', (x1 + x2) / 2)
        text.setAttribute('y', (y1 + y2) / 2 - 12)
        text.setAttribute('fill', '#a5f3fc')
        text.setAttribute('font-size', '12px')
        text.setAttribute('text-anchor', 'middle')
        text.setAttribute('font-weight', '600')
        text.textContent = label
        svg.appendChild(text)
      }
    }
    
    // Draw boxes
    // Draw boxes with much larger size and better spacing
    const boxWidth = 180
    const boxHeight = 120
    const boxY = 150
    const spacing = 220
    
    const problem = state.problem ? state.problem.substring(0, 35) : '📋 Problem'
    createBox(10, boxY, boxWidth, boxHeight, problem, 'rgba(239,68,68,0.3)')
    
    const outcomesText = state.outcomes.length > 0 ? state.outcomes[0].substring(0, 25) : '🎯 Outcomes'
    createBox(10 + spacing, boxY, boxWidth, boxHeight, outcomesText, 'rgba(59,130,246,0.3)')
    
    const approachText = state.approach ? state.approach.substring(0, 35) : '🔧 Approach'
    createBox(10 + spacing * 2, boxY, boxWidth, boxHeight, approachText, 'rgba(34,197,94,0.3)')
    
    const stakeText = state.stakeholders.length > 0 ? state.stakeholders[0].substring(0, 20) : '🤝 Stakeholders'
    createBox(10 + spacing * 3, boxY, boxWidth, boxHeight, stakeText, 'rgba(168,85,247,0.3)')
    
    const practiceText = state.practiceChanges.length > 0 ? state.practiceChanges[0].substring(0, 25) : '✨ Practice Changes'
    createBox(10 + spacing * 4, boxY, boxWidth, boxHeight, practiceText, 'rgba(251,146,60,0.3)')
    
    // Draw arrows connecting boxes - center to center
    const arrowY = boxY + boxHeight / 2
    createArrow(10 + boxWidth, arrowY, 10 + spacing, arrowY, '')
    createArrow(10 + spacing + boxWidth, arrowY, 10 + spacing * 2, arrowY, '')
    createArrow(10 + spacing * 2 + boxWidth, arrowY, 10 + spacing * 3, arrowY, '')
    createArrow(10 + spacing * 3 + boxWidth, arrowY, 10 + spacing * 4, arrowY, '')
    
    // Labels for each step
    const labels = [
      { x: 100, y: 60, text: '1️⃣ PROBLEM', size: 14 },
      { x: 100 + spacing, y: 60, text: '2️⃣ OUTCOMES', size: 14 },
      { x: 100 + spacing * 2, y: 60, text: '3️⃣ APPROACH', size: 14 },
      { x: 100 + spacing * 3, y: 60, text: '4️⃣ STAKEHOLDERS', size: 14 },
      { x: 100 + spacing * 4, y: 60, text: '5️⃣ PRACTICES', size: 14 }
    ]
    
    labels.forEach(label => {
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
      text.setAttribute('x', label.x)
      text.setAttribute('y', label.y)
      text.setAttribute('fill', '#06b6d4')
      text.setAttribute('font-size', label.size)
      text.setAttribute('font-weight', 'bold')
      text.setAttribute('text-anchor', 'middle')
      text.textContent = label.text
      svg.appendChild(text)
    })
    
    // Bottom indicator box
    const indText = state.indicators.length > 0 ? state.indicators.length + ' Indicators' : 'Add Indicators'
    createBox(350, 380, 300, 80, indText, 'rgba(6,182,212,0.15)')
    
    // Arrow pointing down to indicators
    createArrow(250, 330, 500, 380, 'measured by')
    
    return svg
  },

  renderVisualization(containerId, state) {
    const container = document.getElementById(containerId)
    if (!container) {
      console.warn('Container not found:', containerId)
      return
    }
    
    container.innerHTML = ''
    const svg = this.drawTheoryOfChange(state)
    svg.setAttribute('width', '100%')
    svg.setAttribute('height', 'auto')
    svg.setAttribute('style', 'min-height: 400px; border: 1px solid rgba(100,116,139,0.2); border-radius: 8px;')
    container.appendChild(svg)
  }
}
