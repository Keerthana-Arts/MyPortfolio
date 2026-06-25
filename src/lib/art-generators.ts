import { ArtPiece } from '@/types'

function drawWatercolorBlob(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, time: number = 0) {
  for (let i = 0; i < 5; i++) {
    ctx.save()
    ctx.globalAlpha = 0.15
    ctx.fillStyle = color
    ctx.beginPath()
    const offset = Math.sin(time + i) * 2
    for (let j = 0; j < 360; j += 10) {
      const radius = size * (0.5 + Math.sin(j * 0.1 + time) * 0.2 + Math.cos(j * 0.05 + time * 0.5) * 0.15)
      const px = x + Math.cos((j + offset) * Math.PI / 180) * radius * (1 + i * 0.1)
      const py = y + Math.sin((j + offset) * Math.PI / 180) * radius * (1 + i * 0.1)
      if (j === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.fill()
    ctx.restore()
  }
}

function drawCatFace(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, time: number = 0) {
  const blink = Math.sin(time * 2) > 0.95 ? 0.1 : 1

  ctx.fillStyle = '#555555'
  ctx.beginPath()
  ctx.arc(x, y, size * 0.4, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#FFDAB9'
  ctx.beginPath()
  ctx.arc(x, y, size * 0.35, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#444444'
  ctx.beginPath()
  ctx.ellipse(x - size * 0.12, y - size * 0.05, size * 0.06, size * 0.06 * blink, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(x + size * 0.12, y - size * 0.05, size * 0.06, size * 0.06 * blink, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#FFB7C5'
  ctx.beginPath()
  ctx.ellipse(x, y + size * 0.05, size * 0.03, size * 0.02, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = '#555555'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(x - size * 0.2, y + size * 0.02)
  ctx.quadraticCurveTo(x - size * 0.3, y - size * 0.05, x - size * 0.35, y)
  ctx.moveTo(x - size * 0.2, y + size * 0.06)
  ctx.quadraticCurveTo(x - size * 0.3, y + size * 0.02, x - size * 0.35, y + size * 0.05)
  ctx.moveTo(x + size * 0.2, y + size * 0.02)
  ctx.quadraticCurveTo(x + size * 0.3, y - size * 0.05, x + size * 0.35, y)
  ctx.moveTo(x + size * 0.2, y + size * 0.06)
  ctx.quadraticCurveTo(x + size * 0.3, y + size * 0.02, x + size * 0.35, y + size * 0.05)
  ctx.stroke()

  ctx.fillStyle = '#555555'
  ctx.beginPath()
  ctx.moveTo(x - size * 0.15, y - size * 0.35)
  ctx.lineTo(x - size * 0.08, y - size * 0.2)
  ctx.lineTo(x, y - size * 0.3)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(x + size * 0.15, y - size * 0.35)
  ctx.lineTo(x + size * 0.08, y - size * 0.2)
  ctx.lineTo(x, y - size * 0.3)
  ctx.fill()
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath()
  ctx.moveTo(x, y + size * 0.3)
  ctx.bezierCurveTo(x - size * 0.5, y - size * 0.2, x - size, y + size * 0.1, x, y + size * 0.8)
  ctx.bezierCurveTo(x + size, y + size * 0.1, x + size * 0.5, y - size * 0.2, x, y + size * 0.3)
  ctx.closePath()
}

function drawDroplet(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.bezierCurveTo(x - size * 0.3, y + size * 0.5, x - size * 0.3, y + size, x, y + size * 1.2)
  ctx.bezierCurveTo(x + size * 0.3, y + size, x + size * 0.3, y + size * 0.5, x, y)
  ctx.closePath()
}

function drawLeaf(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, angle: number, color: string) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(angle)
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.bezierCurveTo(-size * 0.3, -size * 0.5, -size * 0.1, -size, 0, -size * 1.2)
  ctx.bezierCurveTo(size * 0.1, -size, size * 0.3, -size * 0.5, 0, 0)
  ctx.fill()
  ctx.strokeStyle = 'rgba(0,0,0,0.1)'
  ctx.lineWidth = 0.5
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(0, -size * 1.1)
  ctx.stroke()
  ctx.restore()
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.fillStyle = 'rgba(255,255,255,0.8)'
  ctx.beginPath()
  ctx.arc(x, y, size * 0.3, 0, Math.PI * 2)
  ctx.arc(x + size * 0.25, y - size * 0.1, size * 0.25, 0, Math.PI * 2)
  ctx.arc(x + size * 0.5, y, size * 0.3, 0, Math.PI * 2)
  ctx.arc(x + size * 0.25, y + size * 0.05, size * 0.2, 0, Math.PI * 2)
  ctx.fill()
}

function drawFish(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, time: number) {
  const wobble = Math.sin(time * 3) * 3
  ctx.save()
  ctx.translate(x, y + wobble)
  ctx.fillStyle = '#FF9F43'
  ctx.beginPath()
  ctx.ellipse(0, 0, size * 0.4, size * 0.2, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(-size * 0.35, 0)
  ctx.lineTo(-size * 0.55, -size * 0.15)
  ctx.lineTo(-size * 0.55, size * 0.15)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#333'
  ctx.beginPath()
  ctx.arc(size * 0.15, -size * 0.05, size * 0.04, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, outerR: number, innerR: number, points: number) {
  ctx.beginPath()
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR
    const angle = (i * Math.PI) / points - Math.PI / 2
    const px = x + Math.cos(angle) * r
    const py = y + Math.sin(angle) * r
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  }
  ctx.closePath()
}

const artPiecesMeta: Omit<ArtPiece, 'generator'>[] = [
  {
    id: 'morning-coffee-cat',
    title: 'Morning Coffee Cat',
    description: 'A cozy cat enjoying a warm cup of coffee, with steam rising in the shape of little hearts.',
    medium: 'Digital Watercolor',
    year: '2024',
    catCommentary: 'Meow! This is me every morning... I just LOVE the smell of fresh coffee! *purrs contentedly*',
    color: '#FFDAB9',
    animationType: 'breathe',
  },
  {
    id: 'plant-parent',
    title: 'Plant Parent',
    description: 'A cat surrounded by lush green plants, carefully tending to each leaf with gentle paws.',
    medium: 'Ink & Watercolor',
    year: '2024',
    catCommentary: "Psst! Plants are just nature's toys! I help them grow by... sitting on them. You're welcome!",
    color: '#A8E6CF',
    animationType: 'float',
  },
  {
    id: 'stargazer',
    title: 'Stargazer',
    description: 'A curious cat sitting on a crescent moon, surrounded by twinkling stars in a dreamy night sky.',
    medium: 'Digital Illustration',
    year: '2023',
    catCommentary: 'Did you know? Cats can see starlight better than humans! *stretches lazily on the moon*',
    color: '#C7CEEA',
    animationType: 'twinkle',
  },
  {
    id: 'yarn-chaos',
    title: 'Yarn Chaos',
    description: 'A playful cat tangled in colorful yarn, with balls scattered everywhere in joyful disarray.',
    medium: 'Pencil & Digital Color',
    year: '2024',
    catCommentary: "Hehe, I was DEFINITELY not supposed to touch this! But it's soooo squishy! *bats at yarn*",
    color: '#FFB7C5',
    animationType: 'float',
  },
  {
    id: 'rainy-day',
    title: 'Rainy Day',
    description: 'A cat under a tiny umbrella, watching raindrops fall while staying perfectly dry.',
    medium: 'Watercolor Wash',
    year: '2023',
    catCommentary: "Rain is just sky water! I don't like getting wet... but the pitter-patter is nice! *listens*",
    color: '#B8D4E3',
    animationType: 'float',
  },
  {
    id: 'sunbeam-nap',
    title: 'Sunbeam Nap',
    description: 'A sleeping cat curled up in a warm sunbeam, with floating dust motes catching the light.',
    medium: 'Soft Pastels',
    year: '2024',
    catCommentary: '*yawns widely* This is my favorite spot... warm... sleepy... purrrr... *falls asleep*',
    color: '#FFF8B3',
    animationType: 'breathe',
  },
  {
    id: 'bird-watcher',
    title: 'Bird Watcher',
    description: 'A focused cat watching birds on a wire, with twitching tail and intense concentration.',
    medium: 'Sketchy Ink',
    year: '2023',
    catCommentary: "Chirp chirp! One day I'll catch you, little sky mice! *tail twitches excitedly*",
    color: '#BCE4C6',
    animationType: 'float',
  },
  {
    id: 'cookie-thief',
    title: 'Cookie Thief',
    description: 'A guilty-looking cat with cookie crumbs on its face, surrounded by an empty cookie jar.',
    medium: 'Digital Doodle',
    year: '2024',
    catCommentary: "I have NO idea how these crumbs got here! *licks lips suspiciously* The dog did it!",
    color: '#FFE5CC',
    animationType: 'breathe',
  },
  {
    id: 'box-enthusiast',
    title: 'Box Enthusiast',
    description: 'A happy cat sitting inside a cardboard box, perfectly content despite the box being too small.',
    medium: 'Mixed Media',
    year: '2023',
    catCommentary: 'If I fits, I sits! This is MY kingdom now! *pokes head out* All hail the box cat!',
    color: '#F5DEB3',
    animationType: 'breathe',
  },
  {
    id: 'dream-bubbles',
    title: 'Dream Bubbles',
    description: 'A sleeping cat with floating dream bubbles showing yarn, fish, and sunny spots.',
    medium: 'Dreamy Digital',
    year: '2024',
    catCommentary: '*mumbles in sleep* Mmm... big fish... more treats... yaaarn... *purrs in dreams*',
    color: '#E8D4F0',
    animationType: 'float',
  },
  {
    id: 'autumn-leaves',
    title: 'Autumn Leaves',
    description: 'A playful cat batting at falling autumn leaves, surrounded by warm orange and red colors.',
    medium: 'Autumn Palette',
    year: '2023',
    catCommentary: 'These crunchy things are the BEST toys! *pounces on leaf* I caught it! Wait, it moved...',
    color: '#FFB380',
    animationType: 'float',
  },
  {
    id: 'gallery-guardian',
    title: 'Gallery Guardian',
    description: 'A sophisticated cat wearing a tiny beret, holding a paintbrush, guarding the gallery.',
    medium: 'Self Portrait',
    year: '2024',
    catCommentary: 'Welcome to MY gallery! I am the curator AND the star! *adjusts beret with dignity*',
    color: '#C7CEEA',
    animationType: 'breathe',
  },
]

const generators: ((ctx: CanvasRenderingContext2D, size: number, time: number) => void)[] = [
  // 0: Morning Coffee Cat
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    drawWatercolorBlob(ctx, cx, cy + size * 0.1, size * 0.4, '#FFDAB9', time)
    drawWatercolorBlob(ctx, cx, cy + size * 0.2, size * 0.35, '#FFE5CC', time)

    ctx.strokeStyle = '#8B7355'
    ctx.lineWidth = 3
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (let i = 0; i <= 360; i += 5) {
      const r = size * 0.12 + (Math.random() - 0.5) * 2
      const px = cx + Math.cos(i * Math.PI / 180) * r
      const py = cy + size * 0.25 + Math.sin(i * Math.PI / 180) * r * 0.8
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.stroke()

    ctx.strokeStyle = '#A0522D'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.arc(cx + size * 0.12, cy + size * 0.15, size * 0.06, -Math.PI * 0.7, Math.PI * 0.7)
    ctx.stroke()

    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = `rgba(200, 200, 200, ${0.3 + Math.sin(time + i) * 0.1})`
      ctx.lineWidth = 1.5
      ctx.beginPath()
      const sx = cx - size * 0.05 + i * size * 0.05
      const sy = cy + size * 0.05 - Math.abs(Math.sin(time + i * 0.5)) * size * 0.08
      ctx.moveTo(sx, sy)
      ctx.quadraticCurveTo(sx + Math.sin(time + i) * 5, sy - size * 0.06, sx, sy - size * 0.1)
      ctx.stroke()
    }
    drawCatFace(ctx, cx + size * 0.05, cy - size * 0.1, size * 0.25, time)
  },

  // 1: Plant Parent
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    for (let i = 0; i < 6; i++) {
      const px = cx + Math.cos(i * Math.PI / 3 + time * 0.3) * size * 0.25
      const py = cy + Math.sin(i * Math.PI / 3 + time * 0.3) * size * 0.15
      ctx.fillStyle = `rgba(${120 + i * 20}, ${180 + i * 10}, ${120 + i * 15}, 0.7)`
      ctx.beginPath()
      ctx.ellipse(px, py, size * 0.08, size * 0.15, i * 0.5, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.strokeStyle = '#5D8A5D'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(cx, cy + size * 0.3)
    ctx.quadraticCurveTo(cx, cy, cx - size * 0.05, cy - size * 0.1)
    ctx.stroke()
    drawCatFace(ctx, cx, cy - size * 0.05, size * 0.2, time)
  },

  // 2: Stargazer
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    ctx.fillStyle = '#1a1a3e'
    ctx.fillRect(0, 0, size, size)

    for (let i = 0; i < 30; i++) {
      const sx = (i * 37 + 13) % size
      const sy = (i * 53 + 7) % (size * 0.6)
      const twinkle = Math.sin(time * 3 + i) * 0.5 + 0.5
      ctx.fillStyle = `rgba(255, 255, 200, ${twinkle})`
      ctx.beginPath()
      ctx.arc(sx, sy, 1 + twinkle * 2, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.fillStyle = '#FFFACD'
    ctx.beginPath()
    ctx.arc(cx - size * 0.05, cy + size * 0.1, size * 0.18, Math.PI * 0.1, Math.PI * 1.9)
    ctx.lineTo(cx + size * 0.05, cy + size * 0.1)
    ctx.fill()
    drawCatFace(ctx, cx - size * 0.02, cy, size * 0.2, time)
  },

  // 3: Yarn Chaos
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7']
    for (let i = 0; i < 5; i++) {
      const bx = cx + Math.cos(i * 1.3) * size * 0.3
      const by = cy + Math.sin(i * 1.7) * size * 0.25 + size * 0.15
      ctx.strokeStyle = colors[i]
      ctx.lineWidth = 2
      for (let j = 0; j < 8; j++) {
        ctx.beginPath()
        ctx.arc(bx, by, size * 0.04 + j * 2, j * 0.8, j * 0.8 + Math.PI * 1.5)
        ctx.stroke()
      }
    }
    ctx.strokeStyle = '#FF6B6B'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    for (let i = 0; i < 20; i++) {
      ctx.lineTo(cx + Math.cos(i * 0.8 + time) * (size * 0.05 + i * 3), cy + Math.sin(i * 1.2 + time) * (size * 0.03 + i * 2))
    }
    ctx.stroke()
    drawCatFace(ctx, cx, cy - size * 0.05, size * 0.22, time)
  },

  // 4: Rainy Day
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    ctx.fillStyle = '#87CEEB'
    ctx.fillRect(0, 0, size, size * 0.3)

    ctx.fillStyle = '#5F9EA0'
    ctx.beginPath()
    ctx.moveTo(cx - size * 0.15, cy - size * 0.15)
    ctx.quadraticCurveTo(cx, cy - size * 0.35, cx + size * 0.15, cy - size * 0.15)
    ctx.lineTo(cx + size * 0.13, cy - size * 0.12)
    ctx.quadraticCurveTo(cx, cy - size * 0.3, cx - size * 0.13, cy - size * 0.12)
    ctx.fill()

    ctx.strokeStyle = '#4A4A4A'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(cx, cy - size * 0.15)
    ctx.lineTo(cx, cy - size * 0.35)
    ctx.stroke()

    for (let i = 0; i < 15; i++) {
      const rx = (i * 47 + time * 20) % size
      const ry = (i * 31 + time * 80) % size
      ctx.fillStyle = `rgba(100, 149, 237, ${0.4 + Math.sin(time + i) * 0.2})`
      ctx.beginPath()
      drawDroplet(ctx, rx, ry, 4)
      ctx.fill()
    }
    drawCatFace(ctx, cx, cy + size * 0.1, size * 0.2, time)
  },

  // 5: Sunbeam Nap
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    const gradient = ctx.createLinearGradient(0, 0, size, size)
    gradient.addColorStop(0, '#FFF8DC')
    gradient.addColorStop(0.5, '#FFEAA7')
    gradient.addColorStop(1, '#FFF8DC')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)

    ctx.fillStyle = '#FFD700'
    ctx.globalAlpha = 0.2
    ctx.beginPath()
    ctx.ellipse(cx, cy, size * 0.4, size * 0.3, Math.PI * 0.15, 0, Math.PI * 2)
    ctx.fill()
    ctx.globalAlpha = 1

    for (let i = 0; i < 10; i++) {
      const dx = (i * 41 + Math.sin(time + i) * 20) % size
      const dy = (i * 57 + Math.cos(time + i * 0.7) * 15) % size
      ctx.fillStyle = `rgba(255, 215, 0, ${0.3 + Math.sin(time * 2 + i) * 0.2})`
      ctx.beginPath()
      ctx.arc(dx, dy, 2, 0, Math.PI * 2)
      ctx.fill()
    }
    drawCatFace(ctx, cx, cy, size * 0.25, time)
  },

  // 6: Bird Watcher
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    ctx.strokeStyle = '#8B7355'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(0, cy - size * 0.2)
    ctx.lineTo(size, cy - size * 0.2)
    ctx.stroke()

    for (let i = 0; i < 4; i++) {
      const bx = size * 0.2 + i * size * 0.2
      const by = cy - size * 0.2 + Math.sin(time * 2 + i) * 3
      ctx.fillStyle = i % 2 === 0 ? '#FF6B6B' : '#4ECDC4'
      ctx.beginPath()
      ctx.arc(bx, by, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = '#555'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(bx + 5, by)
      ctx.lineTo(bx + 12, by - 3)
      ctx.stroke()
    }
    drawCatFace(ctx, cx, cy + size * 0.1, size * 0.22, time)
  },

  // 7: Cookie Thief
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    ctx.fillStyle = '#D2691E'
    ctx.beginPath()
    ctx.ellipse(cx, cy + size * 0.15, size * 0.15, size * 0.12, 0, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = '#8B4513'
    const crumbs = [[-0.12, 0.12, 4], [0.08, 0.18, 3], [0.02, 0.08, 5], [-0.05, 0.22, 3], [0.15, 0.14, 4]]
    crumbs.forEach(([ox, oy, r]) => {
      ctx.beginPath()
      ctx.arc(cx + size * ox, cy + size * oy, r, 0, Math.PI * 2)
      ctx.fill()
    })
    drawCatFace(ctx, cx, cy - size * 0.08, size * 0.22, time)
  },

  // 8: Box Enthusiast
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    ctx.fillStyle = '#D2B48C'
    ctx.fillRect(cx - size * 0.2, cy - size * 0.05, size * 0.4, size * 0.3)
    ctx.strokeStyle = '#8B7355'
    ctx.lineWidth = 3
    ctx.strokeRect(cx - size * 0.2, cy - size * 0.05, size * 0.4, size * 0.3)
    ctx.fillStyle = '#C4A87C'
    ctx.beginPath()
    ctx.moveTo(cx - size * 0.22, cy - size * 0.05)
    ctx.lineTo(cx - size * 0.15, cy - size * 0.15)
    ctx.lineTo(cx + size * 0.25, cy - size * 0.15)
    ctx.lineTo(cx + size * 0.22, cy - size * 0.05)
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
    drawCatFace(ctx, cx, cy + size * 0.05, size * 0.18, time)
  },

  // 9: Dream Bubbles
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    ctx.fillStyle = '#E8D4F0'
    ctx.fillRect(0, 0, size, size)
    drawCatFace(ctx, cx, cy + size * 0.1, size * 0.22, time)

    const bubbles = [
      { x: cx - size * 0.2, y: cy - size * 0.15, r: size * 0.08 },
      { x: cx + size * 0.15, y: cy - size * 0.2, r: size * 0.06 },
      { x: cx, y: cy - size * 0.3, r: size * 0.1 },
    ]
    bubbles.forEach((b, i) => {
      const floatY = Math.sin(time + i) * 5
      ctx.strokeStyle = 'rgba(150, 150, 200, 0.5)'
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(b.x, b.y + floatY, b.r, 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.fill()
      if (i === 0) drawHeart(ctx, b.x, b.y + floatY, b.r * 0.4)
      else if (i === 1) drawFish(ctx, b.x, b.y + floatY, b.r * 0.6, time)
      else drawStar(ctx, b.x, b.y + floatY, b.r * 0.4, b.r * 0.2, 5)
      ctx.fillStyle = i === 0 ? 'rgba(255,150,150,0.6)' : i === 1 ? 'rgba(255,180,100,0.6)' : 'rgba(255,255,150,0.6)'
      ctx.fill()
    })
  },

  // 10: Autumn Leaves
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    const leafColors = ['#FF6B35', '#FF8C42', '#FFA62B', '#D64045', '#E85D4A']
    for (let i = 0; i < 8; i++) {
      const lx = (i * size / 7 + Math.sin(time + i * 0.8) * 20) % size
      const ly = (i * size / 5 + time * 30 + i * 40) % size
      drawLeaf(ctx, lx, ly, 12, time + i, leafColors[i % leafColors.length])
    }
    drawCatFace(ctx, cx, cy + size * 0.1, size * 0.22, time)

    ctx.strokeStyle = '#555'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.moveTo(cx + size * 0.08, cy + size * 0.18)
    ctx.quadraticCurveTo(cx + size * 0.18, cy + size * 0.08 + Math.sin(time * 4) * 8, cx + size * 0.22, cy + size * 0.18)
    ctx.stroke()
  },

  // 11: Gallery Guardian
  (ctx, size, time) => {
    const cx = size / 2, cy = size / 2
    const gradient = ctx.createLinearGradient(0, 0, 0, size)
    gradient.addColorStop(0, '#F5F5DC')
    gradient.addColorStop(1, '#E8DCC8')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)

    ctx.fillStyle = '#222'
    ctx.beginPath()
    ctx.ellipse(cx, cy - size * 0.32, size * 0.1, size * 0.04, 0, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#C7CEEA'
    ctx.beginPath()
    ctx.arc(cx, cy - size * 0.35, size * 0.12, Math.PI, 0)
    ctx.fill()

    drawCatFace(ctx, cx, cy - size * 0.05, size * 0.22, time)

    ctx.strokeStyle = '#8B7355'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(cx + size * 0.2, cy + size * 0.1)
    ctx.lineTo(cx + size * 0.25, cy - size * 0.1)
    ctx.stroke()
    ctx.fillStyle = '#8B4513'
    ctx.beginPath()
    ctx.moveTo(cx + size * 0.25, cy - size * 0.1)
    ctx.lineTo(cx + size * 0.35, cy - size * 0.2)
    ctx.lineTo(cx + size * 0.28, cy - size * 0.08)
    ctx.closePath()
    ctx.fill()
  },
]

export function getArtPieces(): ArtPiece[] {
  return artPiecesMeta.map((meta, i) => ({
    ...meta,
    generator: generators[i],
  }))
}
