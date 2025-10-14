import './ExperienceEducation.css'

export function ExperienceEducation() {
  const section = document.createElement('section')
  section.classList.add('exp-edu')
  section.setAttribute('id', 'experience')

  section.innerHTML = `
    <h2>Mi camino profesional</h2>
    <div class="buttons">
      <button class="tab-btn active" data-tab="experience">Experiencia</button>
      <button class="tab-btn" data-tab="education">Formación</button>
    </div>

    <div class="tab-content experience active">
      <ul>
        <li><strong>Frontend Developer Junior</strong> - Proyecto personal (2024)</li>
        <li><strong>Diseñadora de interfaces</strong> - ConsciousCinema (2025)</li>
      </ul>
    </div>

    <div class="tab-content education">
      <ul>
        <li><strong>Rock the Code</strong> - Desarrollo Frontend (2025)</li>
        <li><strong>Power MBA</strong> - Diseño UX/UI básico (2024)</li>
      </ul>
    </div>
  `

  const buttons = section.querySelectorAll('.tab-btn')
  const contents = section.querySelectorAll('.tab-content')

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'))
      contents.forEach((c) => c.classList.remove('active'))

      btn.classList.add('active')
      const target = section.querySelector(`.${btn.dataset.tab}`)
      if (target) target.classList.add('active')
    })
  })

  return section
}
