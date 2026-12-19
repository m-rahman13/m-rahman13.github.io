const nav = document.querySelector('nav')
const certificates = [...document.querySelectorAll('.cert')]
const viewer = document.querySelector('#viewer')
const [previous, next, dismiss] = viewer.querySelectorAll('button')
// Extra photos are grouped by the filename of each achievement's certificate.
const extraPhotos = {
  // 'robo-app.jpg': [{ src: 'assets/images/team.jpg', alt: 'Team at the competition' }],
}
let photos = []
let achievement = ''
let current = 0
function showPhoto(index) {
  current = (index + photos.length) % photos.length
  const photo = photos[current]
  const image = viewer.querySelector('img')
  image.src = photo.src
  image.alt = photo.alt
  viewer.querySelector('#caption').textContent = achievement
  viewer.querySelector('#position').textContent = (current + 1) + ' / ' + photos.length
}
certificates.forEach(card => {
  card.addEventListener('click', event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    achievement = card.querySelector('span').textContent
    const key = card.href.split('/').pop()
    photos = [{src: card.href, alt: 'Certificate for ' + achievement}, ...(extraPhotos[key] || [])]
    previous.hidden = next.hidden = photos.length === 1
    showPhoto(0)
    viewer.showModal()
  })
})
previous.onclick = () => showPhoto(current - 1)
next.onclick = () => showPhoto(current + 1)
dismiss.onclick = () => viewer.close()
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') previous.click()
  if (event.key === 'ArrowRight') next.click()
})
viewer.onclick = event => {
  if (event.target === viewer) viewer.close()
}
// Illustrative terrain contours, independent of any flight logs.
const map = document.querySelector('.sky canvas')
function paintTerrain() {
  const ctx = map.getContext('2d')
  const w = map.clientWidth, h = map.clientHeight
  const ratio = Math.min(devicePixelRatio, 2)
  map.width = w * ratio
  map.height = h * ratio
  ctx.scale(ratio, ratio)
  ctx.fillStyle = '#8bc9df55'
  for (let x = 8; x < w; x += 23)
    for (let y = 8; y < h; y += 23) ctx.fillRect(x, y, 1, 1)
  for (let row = 0; row < 55; row++) {
    ctx.beginPath()
    for (let x = 0; x <= w + 4; x += 4) {
      const u = x / w, t = row / 54
      const peak = Math.exp(-((u - 0.12 - t * 0.2) ** 2) * 55)
        + Math.exp(-((u - 0.94 + t * 0.12) ** 2) * 60)
      const ripple = Math.sin(u * 22 + t * 8) + 0.4 * Math.cos(u * 47 - t * 11)
      ctx.lineTo(x, h * (0.85 + t * 0.42 - peak * (0.32 - t * 0.15) + ripple * 0.035))
    }
    ctx.strokeStyle = row % 5 ? '#45cbb848' : '#69efe098'
    ctx.stroke()
  }
}
paintTerrain()
window.addEventListener('resize', paintTerrain)

const sections = [...document.querySelectorAll('main section')]
function highlightSection() {
  const current = sections.filter(s => s.getBoundingClientRect().top <= 125).pop()
  const id = current?.id === 'research-exp' ? 'experience' : current?.id
  nav.querySelectorAll('a').forEach(link => {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll', highlightSection, { passive: true })
highlightSection()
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
