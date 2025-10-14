import './Footer.css'

export function Footer() {
  const footer = document.createElement('footer')
  footer.classList.add('footer')
  footer.setAttribute('id', 'footer')

  const year = new Date().getFullYear()

  footer.innerHTML = `
  <h2> Contacto <h2>
    <div class="footer-links">
      <a href="https://github.com/TU_USUARIO" target="_blank">GitHub</a>
      <a href="https://www.linkedin.com/in/TU_USUARIO" target="_blank">LinkedIn</a>
    </div>
    <p>© ${year} Paula Meneses. Todos los derechos reservados.</p>
  `

  return footer
}
