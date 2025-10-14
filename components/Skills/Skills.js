import './Skills.css'

export function Skills() {
  const section = document.createElement('section')
  section.classList.add('skills')
  section.setAttribute('id', 'skills')

  section.innerHTML = `
   <div class="skills-container">
    <h2>Habilidades Técnicas</h2>
    <ul class="skills-list">
      <li>💻 HTML5</li>
      <li>🎨 CSS3</li>
      <li>🧠 JavaScript (ES6+)</li>
      <li>⚙️ Git & GitHub</li>
      <li>⚡ Vite</li>
      <li>📦 Modularización y componentes</li>
      <li>📱 Responsive Design</li>
      <li>🎯 DOM & eventos</li>
    </ul>
  `

  return section
}
