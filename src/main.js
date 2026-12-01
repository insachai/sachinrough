import './style.css'

/* ------------------------------------------------------------------ *
 * Studio details — change these once and they update across the site.
 * ------------------------------------------------------------------ */
const STUDIO = {
  name: 'Golden Hour Studio',
  mark: 'GH',
  sub: 'Property Visuals',
  email: 'hello@goldenhourstudio.co',
  phone: '+1 415 555 0182',
  phoneHref: '+14155550182',
  instagram: 'https://instagram.com/',
  telegram: 'https://wa.me/14155550182',
  hours: 'Mon–Sat · 9am–7pm',
}

const PAGES = [
  { href: '/', label: 'Home' },
  { href: '/services.html', label: 'Services' },
  { href: '/results.html', label: 'Results' },
  { href: '/pricing.html', label: 'Pricing' },
  { href: '/contact.html', label: 'Contact' },
]

/* ------------------------------------------------------------------ *
 * Shared header + footer so every page stays in sync.
 * ------------------------------------------------------------------ */
function normalizePath(path) {
  const clean = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '')
  return clean === '/' ? '/' : clean.replace(/\/+$/, '')
}

function currentPath() {
  return normalizePath(window.location.pathname)
}

function buildHeader() {
  const host = document.getElementById('site-header')
  if (!host) return
  const here = currentPath()
  const links = PAGES.map((p) => {
    const active = normalizePath(p.href) === here
    return `<a href="${p.href}"${active ? ' aria-current="page"' : ''}>${p.label}</a>`
  }).join('')

  host.className = 'site-header'
  host.innerHTML = `
    <div class="wrap site-header__inner">
      <a class="brand" href="/" aria-label="${STUDIO.name} — home">
        <span class="brand__name">Golden Hour</span>
        <span class="brand__sub">Studio</span>
      </a>
      <nav class="nav" id="site-nav" aria-label="Main">
        ${links}
      </nav>
      <div class="header-cta">
        <a class="btn" href="/contact.html?service=sample">Start a project</a>
        <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav">
          <span></span>
        </button>
      </div>
    </div>`

  const onScroll = () => host.classList.toggle('is-scrolled', window.scrollY > 8)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  const toggle = host.querySelector('.nav-toggle')
  const nav = host.querySelector('.nav')
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  })
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('is-open')
      toggle.setAttribute('aria-expanded', 'false')
    }
  })
}

function buildFooter() {
  const host = document.getElementById('site-footer')
  if (!host) return
  const year = new Date().getFullYear()
  host.className = 'site-footer'
  host.innerHTML = `
    <div class="wrap">
      <p class="footer__line">Listings, considered.</p>
    </div>
    <div class="wrap footer__grid">
      <div>
        <a class="brand" href="/" aria-label="${STUDIO.name} — home">
          <span class="brand__name">Golden Hour</span>
          <span class="brand__sub">Studio</span>
        </a>
        <p class="footer__about">
          Photo editing and visual finishing for short-let hosts, boutique hotels,
          estate agents and property managers. Send raw photos, receive
          listing-ready images in 48 hours.
        </p>
      </div>
      <div>
        <span class="footer__head">Explore</span>
        <ul class="footer__list">
          <li><a href="/services.html">Services</a></li>
          <li><a href="/results.html">Results</a></li>
          <li><a href="/pricing.html">Pricing</a></li>
          <li><a href="/contact.html">Contact</a></li>
        </ul>
      </div>
      <div>
        <span class="footer__head">Services</span>
        <ul class="footer__list">
          <li><a href="/services.html#twilight">Twilight conversion</a></li>
          <li><a href="/services.html#staging">Virtual staging</a></li>
          <li><a href="/services.html#declutter">Declutter &amp; removal</a></li>
          <li><a href="/services.html#finishing">Colour &amp; HDR finish</a></li>
        </ul>
      </div>
      <div>
        <span class="footer__head">Start a project</span>
        <ul class="footer__list">
          <li><a href="mailto:${STUDIO.email}">${STUDIO.email}</a></li>
          <li><a href="tel:${STUDIO.phoneHref}">${STUDIO.phone}</a></li>
          <li>${STUDIO.hours}</li>
          <li><a href="/contact.html?service=sample">2 free samples</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap footer__bottom">
      <span>© ${year} ${STUDIO.name}</span>
      <span>Sample images are studio demonstrations</span>
      <a href="#main">Back to top ↑</a>
    </div>`
}

/* ------------------------------------------------------------------ *
 * Before / after comparators
 * ------------------------------------------------------------------ */
function initComparators(root = document) {
  root.querySelectorAll('[data-ba]').forEach((el) => {
    if (el.dataset.ready) return
    el.dataset.ready = '1'
    const range = el.querySelector('.ba__range')
    if (!range) return
    el.style.setProperty('--pos', range.value)
    range.addEventListener('input', () => {
      el.style.setProperty('--pos', range.value)
    })
  })
}

document.addEventListener('input', (e) => {
  const range = e.target.closest('.ba__range')
  if (!range) return
  const wrap = range.closest('[data-ba]')
  if (wrap) wrap.style.setProperty('--pos', range.value)
})

/* ------------------------------------------------------------------ *
 * Portfolio filters
 * ------------------------------------------------------------------ */
function initFilters() {
  const bar = document.querySelector('[data-filters]')
  if (!bar) return
  const cards = [...document.querySelectorAll('[data-cat]')]
  bar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter')
    if (!btn) return
    const filter = btn.dataset.filter
    bar.querySelectorAll('.filter').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.cat.split(' ').includes(filter)
      card.classList.toggle('is-hidden', !match)
    })
    const count = document.querySelector('[data-count]')
    if (count) {
      const shown = cards.filter((c) => !c.classList.contains('is-hidden')).length
      count.textContent = `${shown} ${shown === 1 ? 'project' : 'projects'}`
    }
  })
}

/* ------------------------------------------------------------------ *
 * Lightbox — clones the comparator so it stays interactive
 * ------------------------------------------------------------------ */
function initLightbox() {
  const modal = document.querySelector('[data-modal]')
  if (!modal) return
  const body = modal.querySelector('[data-modal-body]')
  const caption = modal.querySelector('[data-modal-caption]')
  let lastFocus = null

  const close = () => {
    modal.classList.remove('is-open')
    modal.setAttribute('aria-hidden', 'true')
    document.body.style.overflow = ''
    body.innerHTML = ''
    if (lastFocus) lastFocus.focus()
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-expand]')
    if (trigger) {
      const card = trigger.closest('[data-cat]') || trigger.closest('.result-card') || trigger.parentElement
      const ba = card.querySelector('[data-ba]')
      if (!ba) return
      lastFocus = trigger
      body.innerHTML = ''
      const clone = ba.cloneNode(true)
      clone.dataset.ready = ''
      const range = clone.querySelector('.ba__range')
      if (range) range.value = '50'
      clone.style.setProperty('--pos', '50')
      body.appendChild(clone)
      caption.textContent = trigger.dataset.note || ''
      modal.classList.add('is-open')
      modal.setAttribute('aria-hidden', 'false')
      document.body.style.overflow = 'hidden'
      modal.querySelector('.modal__close').focus()
      return
    }
    if (e.target.closest('[data-modal-close]') || e.target === modal) close()
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) close()
  })
}

/* ------------------------------------------------------------------ *
 * Results library — browser-side upload of finished work
 * ------------------------------------------------------------------ */
const LIB_KEY = 'gh.results.v1'
const LIB_MAX = 8

function readLibrary() {
  try {
    return JSON.parse(localStorage.getItem(LIB_KEY) || '[]')
  } catch {
    return []
  }
}

function writeLibrary(items) {
  try {
    localStorage.setItem(LIB_KEY, JSON.stringify(items))
    return true
  } catch {
    return false
  }
}

function compress(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const max = 1400
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read that image.'))
    }
    img.src = url
  })
}

function initLibrary() {
  const zone = document.querySelector('[data-dropzone]')
  if (!zone) return
  const input = zone.querySelector('input[type="file"]')
  const strip = document.querySelector('[data-preview]')
  const grid = document.querySelector('[data-library-grid]')
  const empty = document.querySelector('[data-library-empty]')
  const form = document.querySelector('[data-library-form]')
  const titleInput = form.querySelector('input[name="title"]')
  const catInput = form.querySelector('select[name="category"]')
  const note = document.querySelector('[data-library-status]')
  let pending = []

  const say = (msg) => {
    if (note) note.textContent = msg
  }

  const render = () => {
    if (!grid) return
    const items = readLibrary()
    grid.innerHTML = items
      .map(
        (item) => `
        <article class="lib-card">
          <img src="${item.src}" alt="${escapeHtml(item.title)}">
          <div class="lib-card__body">
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.category)} · ${item.date}</span>
            <button class="lib-card__del" type="button" data-del="${item.id}">Remove</button>
          </div>
        </article>`,
      )
      .join('')
    if (empty) empty.hidden = items.length > 0
  }

  const takeFiles = async (files) => {
    const list = [...files].filter((f) => f.type.startsWith('image/')).slice(0, 4)
    if (!list.length) {
      say('Please choose image files (JPG, PNG or WebP).')
      return
    }
    say('Preparing preview…')
    try {
      pending = await Promise.all(list.map(compress))
      strip.innerHTML = pending.map((src) => `<img src="${src}" alt="Selected upload preview">`).join('')
      say(`${pending.length} image${pending.length > 1 ? 's' : ''} ready. Add a title and save it to the library.`)
    } catch (err) {
      say(err.message)
    }
  }

  input.addEventListener('change', () => takeFiles(input.files))

  ;['dragenter', 'dragover'].forEach((evt) =>
    zone.addEventListener(evt, (e) => {
      e.preventDefault()
      zone.classList.add('is-drag')
    }),
  )
  ;['dragleave', 'drop'].forEach((evt) =>
    zone.addEventListener(evt, (e) => {
      e.preventDefault()
      zone.classList.remove('is-drag')
    }),
  )
  zone.addEventListener('drop', (e) => {
    if (e.dataTransfer?.files?.length) takeFiles(e.dataTransfer.files)
  })

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!pending.length) {
      say('Choose at least one finished image first.')
      return
    }
    const title = (titleInput.value || '').trim() || 'Untitled project'
    const category = catInput.value
    const items = readLibrary()
    if (items.length + pending.length > LIB_MAX) {
      say(`This browser library holds ${LIB_MAX} images. Remove one before adding more.`)
      return
    }
    const stamp = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    const next = pending.map((src, i) => ({
      id: `${Date.now()}-${i}`,
      title: pending.length > 1 ? `${title} (${i + 1})` : title,
      category,
      date: stamp,
      src,
    }))
    const ok = writeLibrary([...next, ...items])
    if (!ok) {
      say('This browser is out of space for image previews. Remove a few and try again.')
      return
    }
    pending = []
    strip.innerHTML = ''
    form.reset()
    render()
    say('Saved. It appears in the library below, in this browser only.')
  })

  grid.addEventListener('click', (e) => {
    const del = e.target.closest('[data-del]')
    if (!del) return
    writeLibrary(readLibrary().filter((item) => item.id !== del.dataset.del))
    render()
    say('Removed from the library.')
  })

  render()
}

function escapeHtml(str = '') {
  return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
}

/* ------------------------------------------------------------------ *
 * Enquiry form — composes a ready-to-send email
 * ------------------------------------------------------------------ */
function initForm() {
  const form = document.querySelector('[data-enquiry]')
  if (!form) return
  const msg = document.querySelector('[data-form-msg]')

  const params = new URLSearchParams(window.location.search)
  if (params.get('service') === 'sample' && form.elements.intent) {
    form.elements.intent.value = 'Free sample (2 images)'
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    if (!name || !email) {
      msg.hidden = false
      msg.textContent = 'Please add your name and email so we can reply.'
      return
    }

    const services = data.getAll('services')
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Property type: ${data.get('property')}`,
      `Number of photos: ${data.get('volume')}`,
      `Services needed: ${services.length ? services.join(', ') : 'Not sure yet'}`,
      `Deadline: ${data.get('deadline') || 'Flexible'}`,
      '',
      'Project notes:',
      String(data.get('notes') || '—'),
    ]

    const subject = encodeURIComponent(`Project enquiry — ${data.get('property')} — ${name}`)
    const body = encodeURIComponent(lines.join('\n'))
    const mailto = `mailto:${STUDIO.email}?subject=${subject}&body=${body}`

    msg.hidden = false
    msg.innerHTML = `Thanks, ${escapeHtml(name.split(' ')[0])}. Your details are ready — <a href="${mailto}">open your email app to send them</a>, or copy them below and message us directly.`
    window.location.href = mailto
    form.dataset.ready = '1'
  })
}

/* ------------------------------------------------------------------ *
 * Scroll reveal
 * ------------------------------------------------------------------ */
function initReveal() {
  const items = document.querySelectorAll('.reveal')
  if (!items.length) return
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'))
    return
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          io.unobserve(entry.target)
        }
      })
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  )
  items.forEach((el) => io.observe(el))
}

function init() {
  buildHeader()
  buildFooter()
  initComparators()
  initFilters()
  initLightbox()
  initLibrary()
  initForm()
  initReveal()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
