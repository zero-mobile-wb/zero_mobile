import { useEffect, useRef, useState, type ReactNode } from 'react'
import heroImage from '../assets/hero.png'
import about1 from '../assets/about1.jpg'
import about2 from '../assets/about2.png'
import mobile3 from '../assets/mobile3.png'
import downloadImg from '../assets/download.png'
import solanaIcon from '../assets/solana.png'
import usdcIcon from '../assets/usdc.png'

const CARD_COUNT = 4

// Professional Play Store badge
const PlayStoreBadge = ({ className }: { className?: string }) => (
  <img
    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAF9klEQVR4nO3ZaUwUdxjH8UnaBtce75qmSZv0XZPKLscufdGEmZ3ZexFkVxYt2LTVBLUe1KO3rYiKeODFoRyKglyLd71aVGRnATkUBBRimkpbkpadXTDxwMT8fZrZYU9mD5RjTXiSz7t98f29m53BsJmbuck9opSYJTFqP4up1eTHGLV5klr14o+MxBvYy3CSE+qYGKOmP6ZWC540jNioWSkuFL+GhepJqpTvS2q1Nme00Z0GJEYNiKs1fRKjKgELxXu76FhmjFGLHLGSGh7VDup6cbUqGgup2z3wz+y8JpOkRoO8Yl2q1CB2qFQ/E1eqjRFVqg+wkLicvxCW8zfMzqVNkmo18ojlgt2oOBUqiD6mfBxdocr+uFz91vQO2NUPDoJ9JlpcqUbese6i7fEOSogqVzLR5fJ0op54dXoG7PwT3An2NNDiChUaG8sF25V7KVNCZJmiN7JMYZj6ATv+AG+CPVfp6GNKxBs7Ghxlp+AcdVOqqIs8pIyYugHb7wIfwe4rdHS5Eo2J9Q4+4iCHyFIHGYo4JCsTF6renfwB2X3gYZuLIOcyHXVUgcYGu8fKIfKwgwwiD3EiWMXUQ1GxLPvDkk/enLwB23oBy7rjk2BHHR11RI4CBpe4KaZciigQFZEDwmIyzWA0vDLxA7beBk6PT4Ltl+jIw3LkiA0UzEVTICokOQdJKLhI0dAr64Y+SjOxA7Z0g0uXT4JtF8wRJTIUURIgdjTY6YAU8s9TNNymENyRAYeqg165cGIGbL4Fnjr5ZXaCIOucOaKIQj6DD3DBQlYBJ/88SUMPheC2DDz0yJ5CN1UIXdQ7LzYgswP43QRs01hhW86aRQdJ5CvYLp9FQP45KQ3dFIIeezCn20uX7AF0yzLgHjHr+QZsugEeMty18wrbfNosLCCRe6xdHgHhowp+JWnoopArlgLo8uMW1Q8dlG78AzLaANvoTyuvsMxTZmEeiezBuQ44hO/HoeAMTsMtEnkFgk+dbjqorPEN+KUFArvOKyzzpDl8vxSx0Xb7cCg4jdPQSSKfgZ0esV5ITicxN/gBPzdDcJpcNriEbaw1z9lLoDl7Y7n4DhIFDOwgAW760U5eDn7AhkYIyk8sM6+wjUZz7knSBDelKKjAGz60j2ojh4MfYI+g+f3IxzSGaM0J06NdOhPckKKgAtt5tLGknFbpUPADnCENnB+Cdc1OlH7cZJu7CN2PXwRPchJoaJOigIFtXlq9tEjrgh/AhnzvUD8uonSjyRaXgu7PTQWHJzvjaWglkN/AVo/Ysa5L44If8N1VGOtKQKLVNSabNgXdj0sFTorTkx3xNLQQyGdgiz2SB8Hago3rvr0M/Op8Eq2qNlk1n6JhbQr4MrI9noZmAvEEAjTzwfuhkUjExn3f/A6+/eayniNaUWmyahaiYe2nMKzxbyQ7joYmAnmENnnDH0AjkQH1z/sosf4S+LSOddFJtKLCZFUvRL6jF8Kw2tNIVhwNjQSCRgI84U/BTBRC84s+zK27AB7W8jkPouVlJqtqAXKEDY3DI3YEjSMw4wA0K7YOruET9Di99hxga/wTLiunGWUyGlItgOc1slVLQwPeDg2xFDah9/VZ8Ee49AgXr1wAwUv2NmBTGtLAMBl/KdPPAJZ+mpdwaSnNKAyIJ8jJpvBDbnhoVSRnMwkJk/infvUpcDnpFJ52mLbIDcgzyhAUqzwJ2WSGMotKNwWvVVadAE/HITytmLbIkpBNboDxS6obUiZP4YutlbXgLnxJEW2RzUc2WRKMh5VK6rVRSdPwanFFDWBfccKXFNKD1HxkZYN8oVjznRhKz1gpfToQ0/Vyd1kVwpZXgWjxAdMgqUfucf7pH1tJfbZVnTrNr9eXVQyIvsw3DUr1yErqIRCG1D9jpHrjMDEvND5wfJGcuek/qQ4xUj0EYpHq6i2ULrQ+MVkJ3XsWQmdlpDrgRejAguv6GFwXmh/52GPIRDGD6+6xsZxEDp7IWInElSBOC93PrI67q1aHMbG6VAs+L5c1GJv4+b8KxevOH8zczGEv9f0Py8zAKovQWyoAAAAASUVORK5CYII="
    alt="Play Store"
    width="24"
    height="24"
    className={className}
  />
)

// Professional App Store badge
const AppStoreBadge = ({ className }: { className?: string }) => (
  <img
    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAFbUlEQVR4nO2WW0xTdxzHSVxikEkR0IlI5apQNNQHE+Me3OKDS/a2ZNvjkmWP25Ite1iWuCyhhV64iSIioCIMEAUKyGSQOZ1b4pyDQu899EoLvVLwMqGUfpee6oFCO/kfjWRJv8kn6en5nu/v96UN/yYkxBVXXHH9L8Qfni84PDwr4Q/7xvkjvvnDIz68Svgjvnk6e3hWHJr1yhY//ive4A/NSkqGvH7+z7N4HZSEZ4k+7MKWl16+5Kanv2TIi02i76VKHBz0SA795MWmMugRsVq+aMBVUHzD7T846MFmUnzD7Q/tQlyAN+CRFg94QEy/C7zeGfBkjmfX7vB17wz9mk0mr98jJv8EZO5xXp8bRPQ6cOSqHqX37Pho0IiiLisOdBjx9R0rvvltCoUdRvBkLrLMPjeKZG45eYFe53yRzAUSCjvNGDT6ENJCIIj3eiic+sOG5/r27hQKu+0gzpU5fcQFCntcIOVAhxk3jXPMwvdnHsO3sMRcf3fXhgPX7MS5hT0uEBfY3+0EKQVddpzsoRBYDmKtLPML4LXpsP+6gzh3f7eTvEDBNQfYkN9qQIvCta7AZ0NG5HdMscosuOYgL5B/1QFWdE7jcIsai4GVT+G2ZR65lyh2eVfDEBfI65wBG3JbLfhixMws718O4t1OHXJbzchrt7HKzOucIS+Q2z4NYn60o7BJBdvDRabA+b8dyLlIIadRjexmPXlmexjiAjlt0yAl+6IBtfdnmOXdT/woblLT75+6bcVHPRSyWyzEuTltLArsa7WDiBYr3r6ixkJgmSnw1YgZ3GYjuOcUcD3xQ+V+guwGFfZdsZFlt9rJC3BbbCAhq0GLocnwIRbSuOMxuPUqcC9Z8E6bZuUsuGVBVpOBKJvbYiMvkHXZho2yt9mMj3v0zJKhY+D9Ti2yms3IumTFsctq5t7c0wAONSrp97MIZhAX2HtxChui2QruWQU07n+YJdsVLmSe0zIebp0SJt8Cc/+y3Blxf+8GIC6Q2WTFRthTT+GH21ZmuYeLAfAvKJF5wbTiOW/AJzKK8QSCQZy4okLmBeOGZoQgLrCn0YoIGkzIqFVhd7U8goP145hfCDDLfX/Lgt3VYxGejDod/ewvq34n/Wl7hIyqSB/trVXRs9bOJy6Q0WDBajJPKzBEzdJ/PRItBpZxslWNjDo9jjUr4V91Qq9VKPumfhZ7ahQRs0MQF3jrvAUM9SYcbVKCrbpVHuw6raGpuzf9Qv/RJiU9c/UOxAV2nTNjNburJtCv8WIpyi/NF+mOaQ47q1XYVWdETo0czsf+qL6l5SD61B561tr5xAV2njUhgjMGpFcqkSYeZUV6tTacU6PD5wMGZunFQBBH6uUrvkolPWvtfOIC6WdMiEqtAWmScaSKRpEmmUB6DRXdF/N5I9Ilcvxle8SUGNR6w1n/8RxxgbTTRkQjVapC9e82PF1axj3rQxxvVCC1QhPVG5NqCiealfSB91wftGmQVqWP+QxxgdQaA6KRUvYg4t/mp9f1dIFY/ljsEE+gddTJ5PQo3dghVsT0ExfgVBnmUqoMWAtHKEe/2ksPvaHxIkU4ts6zISop5FWOwfLshP6y34AUiSaGf3KWuEByBTXOqZjEOqR6cEpHUVQlB6d0DByJbr1no4i12Cl4gDzpGJKFE+BIqai+5IrJMfICUkqcLKUQE4ku9j0SJPoXZm2XUuXkBcqo/O0iyr9dTGGTWUyW6PMS2ChJpCt/U6THZpIk0gsTWKsLW5KEOllSmQ6bRG9oB/YFnpVIFOjKtwl0/m1CHV4Ti4kCrfDll1+lrWVUfqJQJ0oUaOWJAu3cq146UaCdC2fryreWsvzOxxVXXHElvG79Cz6asNinRc1eAAAAAElFTkSuQmCC"
    alt="App Store"
    width="24"
    height="24"
    className={className}
  />
)

export default function Home() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [settled, setSettled] = useState(false)
  const [current, setCurrent] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
          window.setTimeout(() => setSettled(true), 1300)
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  const syncState = () => {
    const track = trackRef.current
    if (!track) return
    const { scrollLeft, scrollWidth, clientWidth } = track
    const max = scrollWidth - clientWidth
    const cards = Array.from(track.children) as HTMLElement[]
    const step = cards.length > 1
      ? cards[1].offsetLeft - cards[0].offsetLeft
      : track.clientWidth

    const idx = step > 0 ? Math.round(scrollLeft / step) : 0
    setCurrent(Math.min(idx, CARD_COUNT - 1))
    setCanPrev(scrollLeft > 4)
    setCanNext(scrollLeft < max - 4)
  }

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const cards = Array.from(track.children) as HTMLElement[]
    const step =
      cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : track.clientWidth
    track.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  useEffect(() => {
    const frame = requestAnimationFrame(syncState)
    window.addEventListener('resize', syncState)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', syncState)
    }
  }, [])

  return (
    <>
      <section className="w-full px-8 md:px-14 pt-6 md:pt-8 pb-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center min-h-[calc(100vh-7rem)]">
          <div className="max-w-xl pt-4 md:pt-0">
            <h1 className="font-inter font-semibold tracking-tight text-black text-5xl sm:text-6xl md:text-7xl leading-[1.06]">
              Make your money move anywhere
            </h1>

            <p className="mt-7 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg">
              Buy, sell, and hold USDC with a Nigerian virtual account. Seamless
              on-ramp and off-ramp your money, moving at the speed of crypto.
            </p>

            <a
              href="https://wallet.zeromobile.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 px-10 py-4 bg-[#004d48] text-white rounded-full font-bold text-lg hover:bg-[#00665f] transition-all hover:-translate-y-0.5"
            >
              Get started <span className="text-xs">→</span>
            </a>
          </div>

          <div className="rounded-3xl md:rounded-[2rem] overflow-hidden h-[46vh] md:h-[70vh]">
            <img
              src={heroImage}
              alt="Zero Hero"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Partners strip */}
      <section className="w-full bg-white px-5 md:px-8 py-10 md:py-14 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-8 md:mb-10">
            Our partners
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-10 md:gap-x-16 gap-y-7">
            <Partner name="Solana">
              <img
                src={solanaIcon}
                alt=""
                className="h-12 w-12 object-contain transition-all duration-300"
              />
            </Partner>

            <Partner name="Bitnob">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111] text-white text-sm font-black transition-all duration-300">
                b
              </span>
            </Partner>

            <Partner name="Base">
              <span className="h-12 w-12 rounded-full bg-[#0052FF] transition-all duration-300" />
            </Partner>

            <Partner name="USDC">
              <img
                src={usdcIcon}
                alt=""
                className="h-12 w-12 object-contain transition-all duration-300"
              />
            </Partner>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#013026] px-8 md:px-14 py-16 md:py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 md:gap-16 items-center">
          <div className="relative w-full max-w-xl">
            <img
              src={about1}
              alt="About Zero"
              className="w-full rounded-3xl object-cover hidden md:block"
            />
            <img
              src={about2}
              alt="About Zero"
              className="
                w-full rounded-3xl object-cover shadow-[0_12px_40px_rgba(0,0,0,0.3)]
                md:absolute md:left-0 md:bottom-0 md:w-56 md:-translate-x-1/4 md:translate-y-1/4
                md:rounded-2xl md:border-4 md:border-[#013026]
              "
            />
          </div>

          <div className="w-full text-center md:text-left">
            <p className="text-2xl sm:text-3xl md:text-4xl text-white/90 leading-relaxed max-w-3xl mx-auto md:mx-0">
              A self-custody web wallet with ZeroSpend get a virtual account to
              on-ramp and off-ramp your USDC in one place, ready to spend anywhere
              your money moves.
            </p>

            <a
              href="https://wallet.zeromobile.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center justify-center md:justify-start gap-2.5 px-10 py-4 bg-white text-[#013026] rounded-full font-bold text-lg hover:bg-white/90 transition-all"
            >
              Get onboarded
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ALL IN ONE — white section, big dark card */}
      <section className="w-full bg-white px-8 md:px-14 py-20 md:py-28">
        <div className="rounded-[3rem] border border-[#2a2412] bg-[#120f00] p-12 md:p-24">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="max-w-lg">
              <h2 className="font-inter font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-6 leading-[1.15]">
                Leave Multiple Apps Behind
              </h2>
              <p className="text-lg sm:text-xl text-[#c9c0a8] leading-relaxed">
                Your Complete Financial Life, All in One Place. Onboard lets
                you move money your way, at real rates, without the rules.
              </p>
            </div>

            <div className="w-full flex justify-center">
              <img
                src={mobile3}
                alt="Mobile UI"
                className="w-full max-w-[480px] md:max-w-[600px] rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Controlled by you — carousel with prev / next */}
      <section className="w-full bg-[#fbf8e5] px-5 md:px-8 py-14 md:py-20 overflow-hidden">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 md:mb-10">
            <div>
              <span className="block text-xs font-bold uppercase tracking-[0.25em] text-[#004d48] mb-3">
                Why Zero
              </span>
              <h2 className="font-inter font-bold text-3xl sm:text-4xl md:text-5xl text-[#120f00] tracking-tight leading-[1.12]">
                Controlled by you.<br />
                Secured by us.
              </h2>
            </div>

            <div className="md:text-right">
              <p className="text-base md:text-lg text-[#120f00]/60 leading-relaxed max-w-sm md:ml-auto">
                Four principles that keep your money yours — and make moving it
                across borders feel effortless.
              </p>

              <div className="flex items-center gap-3 mt-4 md:justify-end">
                <button
                  type="button"
                  onClick={() => scrollBy(-1)}
                  disabled={!canPrev}
                  aria-label="Previous card"
                  className="w-12 h-12 flex items-center justify-center border border-[#120f00]/20 text-[#120f00] transition-all duration-200 hover:bg-[#120f00] hover:text-white disabled:opacity-30 disabled:pointer-events-none disabled:hover:bg-transparent disabled:hover:text-[#120f00]"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m0 0l6-6m-6 6l6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollBy(1)}
                  disabled={!canNext}
                  aria-label="Next card"
                  className="w-12 h-12 flex items-center justify-center border border-[#120f00]/20 text-[#120f00] transition-all duration-200 hover:bg-[#120f00] hover:text-white disabled:opacity-30 disabled:pointer-events-none disabled:hover:bg-transparent disabled:hover:text-[#120f00]"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m0 0l-6-6m6 6l-6 6" />
                  </svg>
                </button>
                <span className="ml-2 font-inter font-bold text-sm tracking-[0.15em] text-[#120f00]/45 tabular-nums">
                  {String(current + 1).padStart(2, '0')} / 04
                </span>
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            onScroll={syncState}
            className="mx-auto max-w-7xl flex gap-4 md:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <ScrollCard
              i={0}
              revealed={revealed}
              settled={settled}
              current={current}
              index="01"
              bg="#e7f5a2"
              light
              title="Welcome to Zero Mobile"
              body="Your self-custody web wallet with ZeroSpend — get a virtual account to on-ramp and off-ramp USDC in one place."
            />
            <ScrollCard
              i={1}
              revealed={revealed}
              settled={settled}
              current={current}
              index="02"
              bg="#8cc084"
              light
              title="Self Custody"
              body="You hold your own keys. Your money, your rules — no intermediaries, no freezes, no gatekeepers."
            />
            <ScrollCard
              i={2}
              revealed={revealed}
              settled={settled}
              current={current}
              index="03"
              bg="#004d48"
              title="Spend Directly with ZeroSpend"
              body="Spend your USDC anywhere your money moves with the ZeroSpend virtual account and card."
            />
            <ScrollCard
              i={3}
              revealed={revealed}
              settled={settled}
              current={current}
              index="04"
              bg="#013026"
              title="Real Rates, No Rules"
              body="Move money at real rates, at the speed of crypto. Seamless on-ramp and off-ramp your money."
            />
          </div>
        </div>
      </section>

      {/* Download section — professional */}
      <section className="w-full bg-[#ffe77d] px-6 md:px-14 py-12 md:py-24">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="col-span-12 md:col-span-7 order-2 md:order-1">
            <img
              src={downloadImg}
              alt="Zero Mobile App"
              className="w-full max-w-[640px] mx-auto rounded-2xl"
            />
          </div>

          <div className="col-span-12 md:col-span-5 order-1 md:order-2 text-center md:text-left pt-8 md:pt-0">
            <h2 className="font-inter font-bold text-2xl sm:text-3xl md:text-4xl md:text-5xl text-[#120f00] tracking-tight mb-5 leading-[1.15]">
              Get the App
            </h2>
            <p className="text-base sm:text-lg text-[#120f00]/70 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
              Download Zero Mobile and start moving money at the speed of crypto.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <a
                href="#"
                className="w-full sm:w-auto flex items-center justify-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-4 bg-[#120f00] text-white rounded-2xl font-semibold text-base sm:text-lg hover:bg-[#120f00]/90 transition-all group"
                aria-label="Download on Play Store"
              >
                <PlayStoreBadge className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
                <div className="hidden sm:block text-left">
                  <span className="text-xs opacity-60">Download on</span>
                  <span className="block text-base font-bold">Play Store</span>
                </div>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-auto hidden sm:inline">Coming Soon</span>
              </a>
              <a
                href="#"
                className="w-full sm:w-auto flex items-center justify-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-4 bg-[#120f00] text-white rounded-2xl font-semibold text-base sm:text-lg hover:bg-[#120f00]/90 transition-all group"
                aria-label="Download on App Store"
              >
                <AppStoreBadge className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
                <div className="hidden sm:block text-left">
                  <span className="text-xs opacity-60">Download on</span>
                  <span className="block text-base font-bold">App Store</span>
                </div>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full ml-auto hidden sm:inline">Coming Soon</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Partner({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="group flex items-center gap-3 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300">
      {children}
      <span className="font-inter font-bold text-lg md:text-xl tracking-tight text-gray-900">
        {name}
      </span>
    </div>
  )
}

function ScrollCard({
  bg,
  title,
  body,
  index,
  light = false,
  i = 0,
  revealed = true,
  settled = true,
  current = 0,
}: {
  bg: string
  title: string
  body: string
  index?: string
  light?: boolean
  i?: number
  revealed?: boolean
  settled?: boolean
  current?: number
}) {
  const active = i === current

  return (
    <div
      className={`group snap-start flex-none w-[82%] sm:w-[55%] lg:w-[calc((100%-2.5rem)/3)] flex flex-col justify-between min-h-[340px] md:min-h-[400px] p-8 md:p-9 border transition-all duration-700 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(0,0,0,0.14)] ${revealed
        ? 'opacity-100 translate-x-0'
        : 'opacity-0 translate-x-24'
        } ${active ? 'shadow-[0_24px_50px_rgba(0,0,0,0.14)]' : ''}`}
      style={{
        backgroundColor: bg,
        borderColor: light ? 'rgba(18,15,0,0.10)' : 'rgba(255,255,255,0.16)',
        transitionDelay: settled ? '0ms' : `${i * 180}ms`,
      }}
    >
      {index && (
        <span
          className={`block font-inter font-bold text-sm tracking-[0.2em] ${light ? 'text-[#120f00]/45' : 'text-white/45'
            }`}
        >
          {index}
        </span>
      )}

      <div className="mt-6">
        <h3
          className={`font-inter font-bold text-2xl md:text-[1.7rem] leading-[1.2] tracking-tight mb-3 ${light ? 'text-[#120f00]' : 'text-white'
            }`}
        >
          {title}
        </h3>
        <p
          className={`text-[0.975rem] leading-relaxed ${light ? 'text-[#120f00]/70' : 'text-white/80'
            }`}
        >
          {body}
        </p>
      </div>
    </div>
  )
}
