/**
 * Loading intro: the Kiwi logo builds itself while the homepage loads.
 *
 *   1. a blue water drop falls and hits a still surface; ripples spread
 *   2. the black letters rise up out of the water, one after another
 *   3. the blue squares drop onto the i's, the K's triangle flips in, ™ pops
 *   4. the side lines draw out and SANITARYWARE fades up letter by letter
 *   5. if the page still isn't ready, a small wave keeps flowing under the logo
 *   6. when the page is ready, the screen lifts away with a wave-shaped edge
 *
 * It is plain HTML + CSS + a tiny inline script, injected into index.html at build time
 * (see vite.config.ts), so it shows instantly, before the app's JavaScript arrives.
 * Shown once per browser tab, on the homepage only. Never longer than MAX_MS.
 * Reduced motion: the logo simply fades in and out.
 */
import { BLUE, INK, WORDMARK } from '../components/logoPaths.ts'

const MIN_MS = 2800 // the logo animation needs this long to finish
const MAX_MS = 6000 // never hold a visitor longer than this, ready or not
const LOGO_BLUE = '#2B5DAB'
const INK_COLOUR = '#141414'
const PORCELAIN = '#F7F7F4'

// pieces of the logo, by index in logoPaths.ts
const RISE = [INK[0], INK[5], INK[3], INK[2], INK[1], INK[4]] // K, K leg, i, W left, W right, i
const LINE_LEFT = INK[7]
const LINE_RIGHT = INK[6]
const TM = [INK[8], INK[9], INK[10]]
const [TRIANGLE, SQUARE_1, SQUARE_2] = BLUE

const path = (d: string, attrs = '') => `<path d="${d}" ${attrs}/>`

const svg = `
<svg class="ki-logo" viewBox="150 360 792 370">
  <defs><clipPath id="ki-water"><rect x="140" y="300" width="820" height="302"/></clipPath></defs>
  <circle class="ki-drop" cx="546" cy="591" r="9" fill="${LOGO_BLUE}"/>
  <ellipse class="ki-ripple" cx="546" cy="602" rx="40" ry="4" fill="none" stroke="${LOGO_BLUE}" stroke-width="2" vector-effect="non-scaling-stroke"/>
  <ellipse class="ki-ripple ki-ripple-2" cx="546" cy="602" rx="40" ry="4" fill="none" stroke="${LOGO_BLUE}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
  <g clip-path="url(#ki-water)" fill="${INK_COLOUR}">
    ${RISE.map((d, i) => path(d, `class="ki-rise" style="--d:${i * 65}ms"`)).join('\n    ')}
  </g>
  <g fill="${LOGO_BLUE}">
    ${path(TRIANGLE, 'class="ki-tri"')}
    <g class="ki-bob">${path(SQUARE_1, 'class="ki-sq" style="--d:0ms"')}</g>
    <g class="ki-bob" style="animation-delay:3.1s">${path(SQUARE_2, 'class="ki-sq" style="--d:140ms"')}</g>
  </g>
  <g class="ki-tm" fill="${INK_COLOUR}">${TM.map((d) => path(d)).join('')}</g>
  <g fill="${INK_COLOUR}">
    ${path(LINE_LEFT, 'class="ki-line ki-line-l"')}
    ${path(LINE_RIGHT, 'class="ki-line ki-line-r"')}
  </g>
  <g fill="${LOGO_BLUE}">
    ${WORDMARK.map((d, i) => path(d, `class="ki-letter" style="--i:${i}"`)).join('\n    ')}
  </g>
  <path class="ki-wait" d="M470 706 q19 -9 38 0 t38 0 t38 0 t38 0" fill="none" stroke="${LOGO_BLUE}" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
</svg>`

const css = `
#kiwi-intro{display:none}
html.intro #kiwi-intro{display:flex;position:fixed;inset:0;z-index:2147483000;align-items:center;justify-content:center;background:${PORCELAIN};pointer-events:none;will-change:transform}
html.intro-hold{overflow:hidden}
.ki-stage{width:min(80vw,580px)}
.ki-logo{display:block;width:100%;height:auto;overflow:visible}
.ki-logo *{transform-box:fill-box;transform-origin:center}
.ki-edge{position:absolute;left:0;top:100%;width:100%;height:16vh;display:block}

.ki-drop{animation:ki-drop .62s cubic-bezier(.55,0,1,.45) .15s both}
.ki-ripple{animation:ki-ripple 1.3s cubic-bezier(.2,.7,.3,1) .74s both}
.ki-ripple-2{animation-duration:1.6s;animation-delay:.92s;--rs:9}
.ki-rise{animation:ki-rise .95s cubic-bezier(.16,1,.3,1) calc(.72s + var(--d)) both}
.ki-tri{animation:ki-tri .8s cubic-bezier(.34,1.56,.64,1) 1.3s both}
.ki-sq{animation:ki-sq .75s cubic-bezier(.34,1.56,.64,1) calc(1.4s + var(--d)) both}
.ki-bob{animation:ki-bob 2.4s ease-in-out 2.9s infinite alternate}
.ki-tm{animation:ki-pop .5s cubic-bezier(.34,1.56,.64,1) 2s both}
.ki-line{animation:ki-line .75s cubic-bezier(.65,0,.35,1) 1.75s both}
.ki-line-l{transform-origin:right center}
.ki-line-r{transform-origin:left center}
.ki-letter{animation:ki-letter .55s cubic-bezier(.2,.7,.2,1) calc(1.85s + var(--i) * 40ms) both}
.ki-wait{stroke-dasharray:46 170;animation:ki-fade .4s ease 3s both,ki-wait 1.3s linear 3s infinite}

@keyframes ki-drop{0%{transform:translateY(-340px) scale(.7,1.5);opacity:0}18%{opacity:1}92%{transform:translateY(0) scale(.85,1.35);opacity:1}100%{transform:translateY(3px) scale(1.8,.25);opacity:0}}
@keyframes ki-ripple{0%{transform:scale(.15);opacity:0}6%{opacity:1}100%{transform:scale(var(--rs,5.5));opacity:0}}
@keyframes ki-rise{0%{transform:translateY(190px)}100%{transform:none}}
@keyframes ki-tri{0%{transform:translate(-70px,-60px) rotate(-40deg) scale(.4);opacity:0}35%{opacity:1}100%{transform:none;opacity:1}}
@keyframes ki-sq{0%{transform:translateY(-150px);opacity:0}30%{opacity:1}100%{transform:none;opacity:1}}
@keyframes ki-bob{to{transform:translateY(-5px)}}
@keyframes ki-pop{0%{transform:scale(0) rotate(-90deg);opacity:0}100%{transform:none;opacity:1}}
@keyframes ki-line{0%{transform:scaleX(0)}100%{transform:none}}
@keyframes ki-letter{0%{transform:translateY(12px);opacity:0}100%{transform:none;opacity:1}}
@keyframes ki-fade{0%{opacity:0}100%{opacity:1}}
@keyframes ki-wait{to{stroke-dashoffset:-216}}

html.intro-out #kiwi-intro{transform:translateY(calc(-100% - 16vh));transition:transform 1.15s cubic-bezier(.76,0,.24,1)}
html.intro-out .ki-stage{transform:translateY(-7vh) scale(.97);opacity:0;transition:transform .7s cubic-bezier(.5,0,.75,0),opacity .5s ease}

@media (prefers-reduced-motion:reduce){
  #kiwi-intro *{animation:none!important}
  .ki-drop,.ki-ripple,.ki-wait,.ki-edge{display:none}
  #kiwi-intro .ki-stage{animation:ki-fade .5s ease both!important}
  html.intro-out #kiwi-intro{transform:none;opacity:0;transition:opacity .5s ease}
  html.intro-out .ki-stage{transform:none}
}`

// Runs in <head>, before anything paints. Decides whether to show the intro and when to end it.
const script = `
(function () {
  var html = document.documentElement
  var show = location.pathname === '/'
  try { if (sessionStorage.getItem('kiwi-intro')) show = false; else sessionStorage.setItem('kiwi-intro', '1') } catch (e) {}
  if (!show) return
  html.classList.add('intro', 'intro-hold')
  var start = Date.now()
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches
  var min = reduce ? 900 : ${MIN_MS}
  var done = false
  function finish() {
    if (done) return
    done = true
    html.classList.add('intro-out')
    html.classList.remove('intro-hold')
    try { window.dispatchEvent(new Event('kiwi:intro-done')) } catch (e) {}
    setTimeout(function () {
      html.classList.remove('intro', 'intro-out')
      var el = document.getElementById('kiwi-intro')
      if (el && el.parentNode) el.parentNode.removeChild(el)
    }, 1250)
  }
  function check() {
    var waited = Date.now() - start
    var ready = document.readyState === 'complete' && window.__kiwiReady
    if ((ready && waited >= min) || waited >= ${MAX_MS}) finish()
    else setTimeout(check, 100)
  }
  check()
})()`

const edge = `
<svg class="ki-edge" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 0 H1440 V46 C1180 112 900 4 640 46 S220 110 0 58 Z" fill="${PORCELAIN}"/>
  <path d="M1440 46 C1180 112 900 4 640 46 S220 110 0 58" fill="none" stroke="#1C6CB5" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
</svg>`

/** Goes before </head>. */
export const introHead = `<style id="kiwi-intro-css">${css.replace(/\n\s*/g, '')}</style>\n    <script>${script}</script>`

/** Goes straight after <body>. */
export const introBody = `<div id="kiwi-intro" aria-hidden="true"><div class="ki-stage">${svg}</div>${edge}</div>`
