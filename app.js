const nav = document.querySelector('nav')
const menu = document.querySelector('#menu')
const mode = document.querySelector('#mode')
const projects = nav.querySelector('details')
let hoverOpened = false
projects.onpointerenter = e => {
  if (e.pointerType === 'mouse' && innerWidth > 768 && !projects.open) {
    projects.open = hoverOpened = true
  }
}
projects.querySelector('summary').onclick = e => {
  if (hoverOpened && e.detail) e.preventDefault()
  hoverOpened = false
}
projects.onpointerleave = () => {
  if (hoverOpened && !projects.matches(':focus-within')) projects.open = false
  hoverOpened = false
}
function theme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  mode.setAttribute('aria-pressed', String(dark))
  mode.textContent = dark ? '☀' : '☾'
}
try { theme(localStorage.getItem('theme') === 'dark') } catch {}
mode.onclick = () => {
  theme(mode.getAttribute('aria-pressed') !== 'true')
  try { localStorage.setItem('theme', document.documentElement.className) } catch {}
}
function toggle(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', String(open))
  if (!open) projects.open = false
}
menu.onclick = () => {
  toggle(!nav.classList.contains('open'))
  if (nav.classList.contains('open')) nav.querySelector('a').focus()
}
document.addEventListener('click', e => {
  if (!projects.contains(e.target)) projects.open = false
  if (e.target.closest('a') || !e.target.closest('header')) toggle(false)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (projects.open) {
    projects.open = false
    projects.querySelector('summary').focus()
  } else if (nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})
