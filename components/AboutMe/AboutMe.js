import './AboutMe.css'

export function AboutMe() {
  const section = document.createElement('section')
  section.classList.add('about-me')
  section.setAttribute('id', 'about')

  section.innerHTML = `
  <div class="about-container">
       <h2 class="section-title">Sobre mí</h2>
        <p class="about-text">
      Bienvenido/a a mi portfolio, me llamo Paula Meneses, soy una desarrolladora frontend con pasión por crear experiencias web accesibles, útiles y con intención. Me formé en desarrollo web con un enfoque práctico y humano, y desde entonces
      no he dejado de aprender, construir y crecer.
    </p>
    <p>
      Mis proyectos reflejan lo que me importa: el diseño, la accesibilidad, el impacto social y la belleza
      en lo simple. Creo en el poder del código para mejorar la vida de las personas.
    </p>
    <p class="quote">
      "No se trata solo de programar bien, sino de programar con propósito."
    </p>
       </div>
  `

  return section
}
