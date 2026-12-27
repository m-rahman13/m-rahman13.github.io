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

// Keep navigation fixed and move the wallpaper more slowly than its heading.
const wallpaper = document.querySelector('.mast, .sky')
if (wallpaper) {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
  function updateWallpaper() {
    const distance = Math.min(Math.max(0, scrollY), wallpaper.offsetHeight)
    wallpaper.style.setProperty('--shift', reduceMotion.matches ? '0px' : distance * .36 + 'px')
  }
  updateWallpaper()
  addEventListener('scroll', updateWallpaper, {passive:true})
  addEventListener('resize', updateWallpaper)
  reduceMotion.addEventListener('change', updateWallpaper)
}

const menu = document.querySelector('#menu')
const mode = document.querySelector('#mode')
function theme(dark) {
  document.documentElement.classList.toggle('dark', dark)
  mode.setAttribute('aria-pressed', String(dark))
  mode.title = dark ? 'Switch to light mode' : 'Switch to dark mode'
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



const siteFooter = document.querySelector('footer.flight')
if (siteFooter) {
  const info = document.createElement('button')
  info.type = 'button'
  info.className = 'update-info'
  info.setAttribute('aria-label', 'Last update')
  info.setAttribute('aria-controls', 'update-date')
  info.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7v2"/></svg>'
  const note = document.createElement('span')
  note.id = 'update-date'
  note.setAttribute('role', 'status')
  function showDate(open) {
    info.setAttribute('aria-expanded', String(open))
    note.hidden = !open
    note.textContent = open ? 'Last updated ' + new Date(document.lastModified).toLocaleDateString('en-US', {dateStyle:'long'}) : ''
  }
  showDate(false)
  siteFooter.append(info, note)
  info.onclick = () => showDate(note.hidden)
  document.addEventListener('click', e => {
    if (!note.hidden && !info.contains(e.target) && e.target !== note) showDate(false)
  })
  info.addEventListener('keydown', e => {
    if (e.key === 'Escape') showDate(false)
  })
}
