import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const artifactDir = 'C:/Users/Administrator/.gemini/antigravity-ide/brain/8099d637-a1c3-4bfb-b84a-2ded71b9555a'
const outDir = 'd:/Project/aadhancaterers/public/images/leaf-foods'

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true })
}

async function run() {
  console.log('Testing extraction...')

  // 1. Payasam Uruli
  const payasamSrc = path.join(artifactDir, 'traditional_payasam_uruli_1793434564076.jpg')
  if (fs.existsSync(payasamSrc)) {
    const meta = await sharp(payasamSrc).metadata()
    console.log('Payasam meta:', meta.width, meta.height)
    // Extract circle or remove white background
    const img = sharp(payasamSrc)
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
    const { width, height, channels } = info
    const outBuf = Buffer.alloc(width * height * 4)
    for (let i = 0; i < width * height; i++) {
      const r = data[i * channels]
      const g = data[i * channels + 1]
      const b = data[i * channels + 2]
      outBuf[i * 4] = r
      outBuf[i * 4 + 1] = g
      outBuf[i * 4 + 2] = b
      // If close to pure white (> 242)
      if (r > 238 && g > 238 && b > 238) {
        const diff = Math.min(r, g, b) - 238
        const alpha = Math.max(0, 255 - diff * 15)
        outBuf[i * 4 + 3] = alpha
      } else {
        outBuf[i * 4 + 3] = 255
      }
    }
    await sharp(outBuf, { raw: { width, height, channels: 4 } })
      .trim()
      .resize(220, 220, { fit: 'inside' })
      .png()
      .toFile(path.join(outDir, 'payasam-uruli.png'))
    console.log('Saved payasam-uruli.png')
  }

  // 2. Sambar & Rasam Bowls
  const bowlsSrc = path.join(artifactDir, 'sambar_rasam_bowls_1793434535446.jpg')
  if (fs.existsSync(bowlsSrc)) {
    const meta = await sharp(bowlsSrc).metadata()
    console.log('Bowls meta:', meta.width, meta.height)
    // Left bowl is Sambar: approx x: 45, y: 260, w: 460, h: 460
    // Right bowl is Rasam: approx x: 510, y: 260, w: 460, h: 460
    
    async function cropAndIsolate(cropX, cropY, cropSize, filename) {
      const cropped = await sharp(bowlsSrc)
        .extract({ left: cropX, top: cropY, width: cropSize, height: cropSize })
        .raw()
        .toBuffer({ resolveWithObject: true })
      
      const { width, height, channels } = cropped.info
      const outBuf = Buffer.alloc(width * height * 4)
      const cx = width / 2
      const cy = height / 2
      const maxR = width / 2 - 4
      
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const idx = (y * width + x)
          const r = cropped.data[idx * channels]
          const g = cropped.data[idx * channels + 1]
          const b = cropped.data[idx * channels + 2]
          const dist = Math.hypot(x - cx, y - cy)
          
          let alpha = 255
          if (dist > maxR) {
            alpha = 0
          } else if (dist > maxR - 4) {
            alpha = Math.round(((maxR - dist) / 4) * 255)
          } else if (r > 240 && g > 240 && b > 240) {
            alpha = 0
          }
          
          outBuf[idx * 4] = r
          outBuf[idx * 4 + 1] = g
          outBuf[idx * 4 + 2] = b
          outBuf[idx * 4 + 3] = alpha
        }
      }
      
      await sharp(outBuf, { raw: { width, height, channels: 4 } })
        .resize(160, 160)
        .png()
        .toFile(path.join(outDir, filename))
      console.log('Saved', filename)
    }

    await cropAndIsolate(45, 270, 460, 'sambar-bowl.png')
    await cropAndIsolate(515, 270, 460, 'rasam-bowl.png')
  }

  // 3. Rice with paruppu / ghee
  const riceSrc = 'd:/Project/aadhancaterers/public/images/dishes/dish-rice.png'
  if (fs.existsSync(riceSrc)) {
    const meta = await sharp(riceSrc).metadata()
    console.log('Rice meta:', meta.width, meta.height)
    const img = sharp(riceSrc)
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
    const { width, height, channels } = info
    const outBuf = Buffer.alloc(width * height * 4)
    const cx = width / 2
    const cy = height / 2
    const maxR = (width / 2) * 0.88
    
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = y * width + x
        const r = data[idx * channels]
        const g = data[idx * channels + 1]
        const b = data[idx * channels + 2]
        const dist = Math.hypot(x - cx, y - cy)
        
        let alpha = 255
        if (dist > maxR) {
          alpha = 0
        } else if (dist > maxR - 6) {
          alpha = Math.round(((maxR - dist) / 6) * 255)
        } else if (r > 246 && g > 246 && b > 246) {
          alpha = 0
        }
        
        outBuf[idx * 4] = r
        outBuf[idx * 4 + 1] = g
        outBuf[idx * 4 + 2] = b
        outBuf[idx * 4 + 3] = alpha
      }
    }
    
    await sharp(outBuf, { raw: { width, height, channels: 4 } })
      .trim()
      .resize(280, 280, { fit: 'inside' })
      .png()
      .toFile(path.join(outDir, 'rice-steamed.png'))
    console.log('Saved rice-steamed.png')
  }
}

run().catch(console.error)
