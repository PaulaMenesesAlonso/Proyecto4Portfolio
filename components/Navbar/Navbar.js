import './Navbar.css'

export function Navbar() {
  const nav = document.createElement('nav')
  nav.classList.add('navbar')

  nav.innerHTML = `
    <div class="contenido">
      <div class="title">
        <a href="#"><h2>PAULA MENESES</h2></a>
      </div>
      <i class="fa fa-bars bars-button" aria-hidden="true" id="bars-button"></i>
      <nav class="bars">
        <ul>
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#experience">Trayectoria</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Proyectos</a></li>
          <li><a href="#footer">Contacto</a></li>
        </ul>
      </nav>


    </div>
  `

  document.body.prepend(nav)

  const bars = nav.querySelector('.bars')
  const barsButton = nav.querySelector('#bars-button')

  barsButton.addEventListener('click', () => {
    bars.classList.toggle('is-active')
  })
}
