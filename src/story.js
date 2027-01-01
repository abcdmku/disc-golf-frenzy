// Six cuts share an atlas so a slow connection won't interrupt the story between shots.
const shots = [
  {
    title: 'Yesterday afternoon',
    line: 'My longest drive all summer! It made it halfway up the hill.',
    alt: 'A player in a red cap sends a disc soaring above the grass.',
    sound: 'throw',
  },
  {
    title: 'The next group',
    line: 'Then these two stepped up. One flick of the wrist and I heard chains.',
    alt: 'She watches a pair of experienced players throw at the basket.',
    sound: 'chains',
  },
  {
    title: 'The walk home',
    line: 'I practiced that flick all the way home. Even in the driveway.',
    alt: 'She walks home with her disc at sunset.',
  },
  {
    title: 'The morning paper',
    line: '“Disc Golf Frenzy. Get stronger, try new discs and have fun at Sunny Meadows!”',
    alt: 'She spots an ad for Disc Golf Frenzy in the morning paper.',
  },
  {
    title: 'The ride to the park',
    line: 'I grabbed my bag, the $100 I’d saved up, and my bike.',
    alt: 'She pedals along a mountain lake with her backpack.',
  },
  {
    title: 'Sunny Meadows',
    line: 'There it was. A whole valley of baskets. Where do I start?',
    alt: 'She arrives at the lush green disc golf park overlooking the lake.',
    sound: 'xp',
  },
]

export function story(ctx, data = {}) {
  const { root, save, icon } = ctx
  const reduced = save.settings.reduced || matchMedia('(prefers-reduced-motion: reduce)').matches
  const listeners = new AbortController()
  const { signal } = listeners
  let index = 0
  let paused = false
  let ready = false
  let timer

  root.innerHTML = `
    <section class="story-film${reduced ? ' story-still' : ''}" aria-label="Opening story">
      <div class="story-screen" aria-hidden="true"></div>
      <div class="story-controls">
        <div class="story-steps" aria-hidden="true">${shots.map(() => '<i></i>').join('')}</div>
        <button type="button" class="btn icon dark story-pause"></button>
        <button type="button" class="btn dark story-skip">Skip ${icon('SkipForward', 18)}</button>
      </div>
      <div class="story-caption panel">
        <div class="story-copy" aria-live="polite" aria-atomic="true"></div>
        <div class="story-actions">
          <button type="button" class="btn light icon story-previous" aria-label="Previous scene">${icon('ChevronLeft', 24)}</button>
          <button type="button" class="btn gold story-next"></button>
        </div>
      </div>
    </section>`

  const select = (name) => root.querySelector('.story-' + name)
  const screen = select('screen')
  const steps = select('steps').children
  const pause = select('pause')
  const previous = select('previous')
  const next = select('next')

  function stop() {
    clearTimeout(timer)
    listeners.abort()
  }

  function finish() {
    stop()
    save.seenIntro = true
    ctx.commit()
    ctx.go(data.back || 'hub')
  }

  // Resuming gives readers the full time for a caption, including after switching tabs.
  function schedule() {
    clearTimeout(timer)
    if (ready && !paused && !document.hidden && !signal.aborted) {
      timer = setTimeout(advance, index === 3 ? 5700 : 4600)
    }
  }

  function togglePause() {
    paused = !paused
    updatePause()
    schedule()
  }

  function updatePause() {
    pause.innerHTML = icon(paused ? 'Play' : 'Pause', 20)
    pause.title = paused ? 'Resume story' : 'Pause story'
    pause.setAttribute('aria-label', pause.title)
  }

  function show(n) {
    index = n
    const { title, line, alt, sound } = shots[index]
    const layer = document.createElement('div')
    layer.className = 'story-shot story-shot-' + index
    layer.innerHTML = '<div></div>'
    // Keep one old frame beneath the new cut, including during rapid manual skips.
    if (screen.childElementCount > 1) screen.firstElementChild.remove()
    screen.append(layer)
    select('copy').innerHTML = `
      <h2><span class="sr-only">Scene ${index + 1} of ${shots.length}. </span>${title}</h2>
      <p><span class="sr-only">${alt} </span>${line}</p>`
    Array.from(steps).forEach((step, i) => step.classList.toggle('active', i <= n))
    previous.disabled = !index
    next.innerHTML = `${index === shots.length - 1 ? 'Let’s go' : 'Next'} ${icon('ArrowRight', 22)}`
    if (sound && ready) ctx.sound(sound)
    schedule()
  }

  function advance() {
    if (index === shots.length - 1) finish()
    else show(index + 1)
  }

  function rewind() {
    if (index) show(index - 1)
  }

  function keydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.defaultPrevented) return
    switch (event.key) {
      case 'Escape':
        finish()
        break
      case 'ArrowLeft':
        rewind()
        break
      case 'ArrowRight':
        advance()
        break
      case ' ':
      case 'Enter':
        if (event.target.closest?.('button')) return
        advance()
        break
      default:
        return
    }
    event.preventDefault()
    event.stopPropagation()
  }

  select('skip').addEventListener('click', finish, { signal })
  pause.addEventListener('click', togglePause, { signal })
  previous.addEventListener('click', rewind, { signal })
  next.addEventListener('click', advance, { signal })
  screen.addEventListener('click', advance, { signal })
  document.addEventListener('keydown', keydown, { capture: true, signal })
  document.addEventListener('visibilitychange', schedule, { signal })
  updatePause()
  show(0)

  const image = new Image()
  image.onload = image.onerror = () => {
    if (signal.aborted) return
    ready = true
    if (index === 0 && !paused && !document.hidden) ctx.sound('throw')
    schedule()
  }
  image.src = import.meta.env.BASE_URL + 'story.webp'
  return stop
}
