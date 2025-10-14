import './Header.css'

export function Header() {
  const header = document.createElement('header')
  header.classList.add('main-header')

  const container = document.createElement('div')
  container.classList.add('header-container')

  container.innerHTML = `
    <div class="header-text">
      <h1 class="header-title">Paula Meneses</h1>
      <h2 class="header-subtitle">Frontend Developer</h2>
      <p class="header-description">
        Apasionada por crear experiencias web accesibles, conscientes y con propósito.
      </p>
    </div>
    <div class="header-image">
      <img src="assets/Profile.png" alt="Retrato comodín" />
    </div>
      `

  header.appendChild(container)
  return header
}
