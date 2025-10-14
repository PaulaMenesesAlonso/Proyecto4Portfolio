import './style.css'
import { Header } from './components/Header/Header.js'
import { AboutMe } from './components/AboutMe/AboutMe.js'
import { ExperienceEducation } from './components/ExperienceEducation/ExperienceEducation.js'
import { Skills } from './components/Skills/Skills.js'
import { Projects } from './components/Projects/Projects.js'
import { Footer } from './components/Footer/Footer.js'
import { Navbar } from './components/Navbar/Navbar.js'

const app = document.querySelector('#app')

app.append(
  Header(),
  AboutMe(),
  ExperienceEducation(),
  Skills(),
  Projects(),
  Footer(),
  Navbar()
)
