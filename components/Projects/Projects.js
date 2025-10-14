import './Projects.css'

export function Projects() {
  const section = document.createElement('section')
  section.classList.add('projects')
  section.setAttribute('id', 'projects')

  const projectsData = [
    {
      title: 'Tu Tienda de Cine 🎬',
      description:
        'Tienda online interactiva con filtros, carrito y diseño responsive.',
      link: 'https://github.com/PaulaMenesesAlonso/Proyecto2TiendaOnlineCine'
    },
    {
      title: 'El Hogar de los Lectores 📚',
      description:
        'Primeros conocimientos sobre HTML y CSS aplicados en una web de venta de libros.',
      link: 'https://github.com/paulamenesesalonso/proyecto1landingpage'
    },
    {
      title: 'Dibujerest 🖼️',
      description:
        'Búsqueda de imágenes con API y grid visual estilo Pinterest.',
      link: 'https://github.com/PaulaMenesesAlonso/Proyecto3PinterestAsync.git'
    }
  ]

  const container = document.createElement('div')
  container.classList.add('projects-container')

  const title = document.createElement('h2')
  title.textContent = 'Proyectos Destacados'

  const grid = document.createElement('div')
  grid.classList.add('projects-grid')

  projectsData.forEach((project) => {
    const card = document.createElement('div')
    card.classList.add('project-card')

    card.innerHTML = `
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <a href="${project.link}" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
    `
    grid.appendChild(card)
  })

  container.appendChild(title)
  container.appendChild(grid)

  section.appendChild(container)

  return section
}
