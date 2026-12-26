// Preserve bookmarks from the original single-page site.
const legacyPages = {'focus': 'publications.html#focus', 'ms-projects': 'projects.html#ms-projects', 'bs-projects': 'projects.html#bs-projects', 'industry-projects': 'projects.html#industry-projects', 'publications': 'publications.html#publications', 'research-exp': 'publications.html#research-exp', 'experience': 'experience.html', 'education': 'education.html', 'awards': 'awards.html', 'projects': 'projects.html'}
function followBookmark() {
  const key = location.hash.slice(1)
  if (Object.hasOwn(legacyPages, key)) location.replace(legacyPages[key])
}
if (document.querySelector('#about')) {
  followBookmark()
  window.addEventListener('hashchange', followBookmark)
}
if (location.hash === '#research-exp' && document.querySelector('#experience')) {
  location.replace('publications.html#research-exp')
}
const nav = document.querySelector('nav')
if (document.querySelector("#viewer")) {
  const certificates = [...document.querySelectorAll('.cert')]
  const viewer = document.querySelector('#viewer')
  const [previous, next, dismiss] = viewer.querySelectorAll('button')
  // Extra photos are grouped by the filename of each achievement's certificate.
  const extraPhotos = {
    'ogrodoot.jpg': [
      {src: 'assets/images/ogrodoot/Ogrodoot2.jpg', alt: 'Team Ogrodoot with the rover'},
      {src: 'assets/images/ogrodoot/Ogrodoot4.jpg', alt: 'Team members at RUET'}
    ],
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
    viewer.querySelector('#caption').textContent = achievement || photo.alt
    viewer.querySelector('#position').textContent = (current + 1) + ' / ' + photos.length
  }
  certificates.forEach(card => {
    card.addEventListener('click', event => {
      if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
      event.preventDefault()
      achievement = card.querySelector('img')?.alt || card.querySelector('span').textContent
      const key = card.href.split('/').pop()
      photos = [{src: card.href, alt: card.querySelector('img')?.alt || achievement}, ...(extraPhotos[key] || [])]
      previous.hidden = next.hidden = photos.length === 1
      showPhoto(0)
      viewer.showModal()
    })
  })
  for (const gallery of document.querySelectorAll('.rover-photos, .prototype-photos')) {
    const links = [...gallery.querySelectorAll('a')]
    links.forEach((link, index) => {
      link.addEventListener('click', event => {
        if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
        event.preventDefault()
        photos = links.map(a => ({src: a.href, alt: a.querySelector('img').alt}))
        achievement = ''
        previous.hidden = next.hidden = photos.length < 2
        showPhoto(index)
        viewer.showModal()
      })
    })
  }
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
}

if (document.querySelector(".sky")) {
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

  const motion = document.querySelector('#motion')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const aircraft = document.querySelector('#aircraft')
  const rover = document.querySelector('#rover')
  const route = document.querySelector('#route')
  const trail = document.querySelector('#trail')
  let elapsed = 0, lastTime = 0, frame, running
  let flightLength, groundLength, scale
  function moveVehicles() {
    // Follow each curve, turning at the ends.
    function place(vehicle, path, length, period, start, air) {
      const phase = 2 * Math.PI * (elapsed / period + start)
      const distance = length * (.5 - .46 * Math.cos(phase))
      const point = path.getPointAtLength(distance)
      const ahead = path.getPointAtLength(distance + 1)
      const slope = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI
      const heading = Math.sin(phase) > 0 ? 1 : -1
      const zoom = scale * (air ? .72 : 1)
      const angle = slope + (air ? 90 * Math.tanh(6 * Math.sin(phase)) : 0)
      vehicle.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle}) scale(${air ? zoom : zoom * heading} ${zoom})`)
    }
    place(aircraft, route, flightLength, 26000, .12, true)
    place(rover, trail, groundLength, 42000, .64, false)
  }
  function layoutScene() {
    const w = map.clientWidth, h = map.clientHeight
    scale = Math.min(1, h / 390, w / 650 + .2)
    route.setAttribute('d', `M24 ${h*.19} Q${w*.22} ${h*.07} ${w*.5} ${h*.16} T${w-24} ${h*.14}`)
    trail.setAttribute('d', `M20 ${h*.92} Q${w*.25} ${h*.84} ${w*.5} ${h*.92} T${w-78} ${h*.89}`)
    flightLength = route.getTotalLength()
    groundLength = trail.getTotalLength()
    moveVehicles()
  }
  function animate(time) {
    if (lastTime) elapsed += Math.min(64, time - lastTime)
    lastTime = time
    moveVehicles()
    frame = requestAnimationFrame(animate)
  }
  function setMotion(active) {
    running = active
    cancelAnimationFrame(frame)
    lastTime = 0
    if (active) frame = requestAnimationFrame(animate)
    motion.textContent = active ? 'Ⅱ' : '▶'
    motion.title = active ? 'Pause animation' : 'Play animation'
    motion.setAttribute('aria-label', motion.title)
  }
  layoutScene()
  window.addEventListener('resize', layoutScene)
  motion.onclick = () => setMotion(!running)
  reduced.onchange = () => setMotion(!reduced.matches)
  setMotion(!reduced.matches)

}

const menu = document.querySelector('#menu')
const mode = document.querySelector('#mode')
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
}
menu.onclick = () => {
  toggle(!nav.classList.contains('open'))
  if (nav.classList.contains('open')) nav.querySelector('a').focus()
}
document.addEventListener('click', e => {
  if (e.target.closest('a') || !e.target.closest('header')) toggle(false)
})
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return
  if (nav.classList.contains('open')) {
    toggle(false)
    menu.focus()
  }
})

// YouTube requires a web origin. Keep direct image links for file:// and blocked scripts.
const demos = document.querySelectorAll('.demo')
if (demos.length && /^https?:$/.test(location.protocol)) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  window.onYouTubeIframeAPIReady = () => {
    demos.forEach(demo => {
      const preview = demo.querySelector('.demo-preview')
      const videoId = new URL(preview.href).searchParams.get('v')
      let visible = false
      let player
      let ready = false
      let pausedByVisitor = false
      let manual = false

      function syncVideo() {
        const inView = visible && !document.hidden
        if (!inView || (preference.matches && !manual)) {
          if (ready) player.pauseVideo()
          return
        }
        if (!player) {
          const slot = document.createElement('div')
          preview.after(slot)
          player = new YT.Player(slot, {
            host: 'https://www.youtube-nocookie.com',
            videoId,
            playerVars: { origin: location.origin, playsinline: 1, loop: 1, playlist: videoId, controls: 1 },
            events: {
              onReady({target}) {
                ready = true
                target.mute()
                preview.hidden = true
                target.getIframe().title = preview.getAttribute('aria-label')
                if (manual) target.getIframe().focus()
                syncVideo()
              },
              onStateChange({data}) {
                if (data === YT.PlayerState.PAUSED && visible && !document.hidden) pausedByVisitor = true
                if (data === YT.PlayerState.PLAYING) pausedByVisitor = false
              },
              onError({target}) {
                target.destroy()
                preview.hidden = false
                preview.removeEventListener('click', start)
              }
            }
          })
        } else if (ready && !pausedByVisitor) player.playVideo()
      }
      function start(event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return
        event.preventDefault()
        manual = true
        visible = true
        syncVideo()
      }
      preview.addEventListener('click', start)
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.35
        syncVideo()
      }, {threshold: [0, 0.35]}).observe(demo)
      document.addEventListener('visibilitychange', syncVideo)
      preference.addEventListener('change', syncVideo)
    })
  }
  const api = document.createElement('script')
  api.src = 'https://www.youtube.com/iframe_api'
  document.head.append(api)
}

// Keep the banner's bottom edge in the document flow while the title contracts.
const banner = document.querySelector('.mast, .sky')
if (banner) {
  const root = document.documentElement
  const bar = document.querySelector('header')
  const track = document.createElement('div')
  banner.before(track)
  track.append(banner)
  let full, travel
  function redrawBanner() {
    const offset = Math.min(travel, Math.max(0, window.scrollY))
    track.classList.toggle('compact', offset === travel)
    track.style.setProperty('--visible', (full - offset) + 'px')
    track.style.setProperty('--open', 1 - offset / travel)
    track.style.setProperty('--ratio', (full - offset) / full)
  }
  function measureBanner() {
    track.className = ''
    full = banner.offsetHeight
    track.style.height = full + 'px'
    track.style.setProperty('--full', full + 'px')
    track.className = 'banner-track'
    track.style.setProperty('--open', 0)
    const compact = banner.matches('.sky') ? 72 : banner.firstElementChild.offsetHeight + 22
    travel = Math.max(1, full - compact)
    root.style.setProperty('--nav-height', bar.offsetHeight + 'px')
    root.style.setProperty('--compact', compact + 'px')
    track.style.setProperty('--travel', travel + 'px')
    redrawBanner()
  }
  measureBanner()
  new ResizeObserver(measureBanner).observe(bar)
  document.fonts.ready.then(measureBanner)
  window.addEventListener('scroll', redrawBanner, {passive:true})
}
