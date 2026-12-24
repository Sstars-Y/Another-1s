function stars(seed, count) {
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  return Array.from({ length: count }, (_, i) => {
    const angle = i * 2.399963 + random() * .09
    const depth = random() * 2 - 1
    const speed = Math.sqrt(1 - depth * depth) * (.79 + .21 * random())
    const comet = random() < .16
    return {
      dx: Math.cos(angle) * speed, dy: Math.sin(angle) * speed,
      size: comet ? .95 + random() * .45 : .38 + random() * .5,
      phase: random() * 6.28, comet,
      life: comet ? 1.88 + random() * .32 : 1 + random() * 1.2,
      trail: comet ? .26 + random() * .12 : .1 + random() * .18,
      drag: 1.85 + random() * .65
    }
  })
}

const gold = stars(61, 152)
const blush = stars(2026, 136)

function glow(ctx, x, y, r, color, alpha) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, r)
  light.addColorStop(0, '#fff9e9')
  light.addColorStop(.2, color)
  light.addColorStop(1, color + '00')
  ctx.globalAlpha = alpha
  ctx.fillStyle = light
  ctx.fillRect(x - r, y - r, 2 * r, 2 * r)
}

function shell(ctx, x, y, radius, t, burst, particles, color, core, side) {
  const age = t - burst
  const unit = Math.min(radius * .045, Math.max(.65, radius / 145))

  // Sample the launch trail backwards so seeking never needs a previous frame.
  for (let i = 0; i < 48; i++) {
    const u = t - i * .007
    if (u < 0 || u > burst) continue
    const p = 1 - u / burst
    const px = x + side * radius * (.21 * p + .009 * Math.sin(24 * p))
    const py = y + radius * p * (.95 + .65 * p)
    const fade = (1 - i / 48) ** 2
    if (!i) glow(ctx, px, py, unit * 10, color, .85)
    ctx.fillStyle = i < 4 ? core : color
    ctx.globalAlpha = fade
    const s = unit * (1 + fade)
    ctx.fillRect(px - s / 2, py - s / 2, s, s)
  }
  if (age < 0) return

  const flash = Math.exp(-age * 6)
  if (flash > .004) {
    glow(ctx, x, y, radius * (.23 + .32 * (1 - flash)), color, .75 * flash)
    glow(ctx, x, y, unit * 12, core, flash)
  }

  for (const star of particles) {
    if (age >= star.life) continue
    const fade = Math.min(1, (star.life - age) / .65)
    const shimmer = .78 + .22 * Math.sin(star.phase + age * 19)
    const alpha = fade * fade * shimmer
    const size = unit * star.size
    const tail = Math.min(age, star.trail)
    const steps = star.comet ? 11 : 8
    let px, py
    for (let i = 0; i <= steps; i++) {
      const strength = 1 - i / steps
      const a = age - tail * (1 - strength)
      // Exponential drag gives half radius near t=.9; gravity carries spent sparks down.
      const distance = radius * (1 - Math.exp(-star.drag * a))
      const sx = x + distance * star.dx
      const sy = y + distance * star.dy + radius * .135 * a * a
      if (!i) {
        if (alpha > .2) glow(ctx, sx, sy, size * (star.comet ? 5 : 4), color, alpha * .68)
        ctx.globalAlpha = alpha
        ctx.fillStyle = core
        ctx.fillRect(sx - size, sy - size, size * 2, size * 2)
      } else {
        ctx.globalAlpha = alpha * (.08 + .88 * strength ** 2)
        ctx.strokeStyle = i <= 2 ? core : color
        ctx.lineWidth = size * (.38 + strength)
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(sx, sy)
        ctx.stroke()
        if (i >= steps - 4 && Math.sin(star.phase * 37 + i * 13 + a * 9) > .82) {
          ctx.fillStyle = color
          ctx.globalAlpha = alpha * .62
          ctx.fillRect(sx - size / 2, sy - size / 2, size, size)
        }
      }
      px = sx
      py = sy
    }
  }
}

export function frozenFireworks(ctx, w, h, t) {
  if (!(w > 0 && h > 0 && t >= 0 && t < 3)) return
  const r = Math.min(w * .14, h * .185)
  ctx.save()
  try {
    ctx.globalCompositeOperation = 'lighter'
    ctx.shadowColor = 'transparent'
    ctx.filter = 'none'
    ctx.setLineDash([])
    ctx.lineCap = 'round'
    shell(ctx, w * .18, h * .235, r, t, .56, gold, '#ffb648', '#fff1bc', -1)
    shell(ctx, w * .82, h * .28, r * .91, t, .61, blush, '#ff91b6', '#ffe0eb', 1)
  } finally {
    ctx.restore()
  }
}
