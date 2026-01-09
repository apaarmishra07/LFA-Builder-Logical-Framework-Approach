// Validation system for LFA logic
const Validation = {
  rules: {
    problem: { required: true, minLength: 20 },
    outcomes: { required: true, minItems: 1 },
    approach: { required: true, minLength: 20 },
    stakeholders: { required: true, minItems: 2 },
    practiceChanges: { required: true, minItems: 2 },
    indicators: { required: true, minItems: 2 }
  },

  validate(state) {
    const errors = []
    const warnings = []

    // Problem validation
    if (!state.problem || state.problem.trim().length < 20) {
      errors.push({ step: 1, message: 'Problem statement must be at least 20 characters', type: 'error' })
    }

    // Outcomes validation
    if (!state.outcomes || state.outcomes.length === 0) {
      errors.push({ step: 2, message: 'Add at least one student-level outcome', type: 'error' })
    } else if (state.outcomes.length > 5) {
      warnings.push({ step: 2, message: 'Consider simplifying to 3-5 core outcomes', type: 'warning' })
    }

    // Approach validation
    if (!state.approach || state.approach.trim().length < 20) {
      errors.push({ step: 3, message: 'Intervention approach must be at least 20 characters', type: 'error' })
    }

    // Stakeholders validation
    if (!state.stakeholders || state.stakeholders.length < 2) {
      errors.push({ step: 4, message: 'Identify at least 2 key stakeholder groups', type: 'error' })
    }

    // Practice changes validation
    if (!state.practiceChanges || state.practiceChanges.length < 2) {
      errors.push({ step: 5, message: 'Define at least 2 expected practice changes', type: 'error' })
    }
    if (state.practiceChanges.length !== state.stakeholders.length) {
      warnings.push({ step: 5, message: `Ideally, map practice changes to each stakeholder group (${state.stakeholders.length} identified)`, type: 'warning' })
    }

    // Indicators validation
    if (!state.indicators || state.indicators.length < 2) {
      errors.push({ step: 6, message: 'Add at least 2 indicators to measure progress', type: 'error' })
    }

    // Logic checks
    if (state.outcomes.length > 0 && state.indicators.length > 0) {
      if (state.indicators.length < state.outcomes.length) {
        warnings.push({ step: 6, message: 'Consider adding indicators for each outcome', type: 'warning' })
      }
    }

    return { errors, warnings, isValid: errors.length === 0 }
  },

  getSuggestionsForStep(state, step) {
    const suggestions = {
      1: [
        'Focus on a specific system-level challenge (teaching practice, student learning, school processes)',
        'Describe the root causes and impact of the problem',
        'Example: "Students in grades 1-2 lack foundational reading skills due to inconsistent phonics instruction..."'
      ],
      2: [
        'Define observable, measurable changes at the student level',
        'Link outcomes directly to the problem you identified',
        'Use action verbs: demonstrate, master, develop, improve',
        'Example: "Students demonstrate grade-appropriate reading fluency"'
      ],
      3: [
        'Describe the methodology or program model',
        'Include key activities and delivery mechanisms',
        'Explain why this approach will create the desired student outcomes',
        'Example: "Intensive phonics instruction through trained teachers using structured lesson plans"'
      ],
      4: [
        'Include stakeholders at different system levels: school, cluster, block, district',
        'Consider: Teachers, Leaders, Resource Persons, Officials, Community',
        'Minimum: School level (Teachers + Leaders) + District level (Officials)',
        'Ensure you have primary actors and supporting actors'
      ],
      5: [
        'Describe specific behaviors or practices that need to change',
        'Link practice changes to outcomes and approach',
        'Who will do what differently?',
        'Example: "Teachers conduct daily phonics lessons using structured materials"'
      ],
      6: [
        'Create SMART indicators: Specific, Measurable, Achievable, Relevant, Time-bound',
        'Mix output indicators (activities completed) and outcome indicators (change achieved)',
        'Include both quantitative (% students, number of lessons) and qualitative metrics',
        'Example: "% of students demonstrating grade-level reading proficiency", "Teacher implementation fidelity score"'
      ]
    }
    return suggestions[step] || []
  }
}
