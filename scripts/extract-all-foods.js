import fs from 'fs'
import path from 'path'
import sharp from 'sharp'

const artifactDir = 'C:/Users/Administrator/.gemini/antigravity-ide/brain/8099d637-a1c3-4bfb-b84a-2ded71b9555a'
const outDir = 'd:/Project/aadhancaterers/public/images/leaf-foods'

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true })
}

// Helper: Circular crop with feathered edge
async function cropCircle(inputPath, { left, top, width, height }, outName, finalSize = 200, feather = 4) {
  const meta = await sharp(inputPath).metadata()
  const clLeft = Math.max(0, Math.min(Math.round(left), meta.width - 10))
  const clTop = Math.max(0, Math.min(Math.round(top), meta.height - 10))
  const clWidth = Math.min(Math.round(width), meta.width - clLeft)
  const clHeight = Math.min(Math.round(height), meta.height - clTop)

  const cropped = await sharp(inputPath)
    .extract({ left: clLeft, top: clTop, width: clWidth, height: clHeight })
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { width: w, height: h, channels } = cropped.info
  const outBuf = Buffer.alloc(w * h * 4)
  const cx = w / 2
  const cy = h / 2
  const maxR = Math.min(cx, cy) - feather

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x
      const r = cropped.data[idx * channels]
      const g = cropped.data[idx * channels + 1]
      const b = cropped.data[idx * channels + 2]
      const dist = Math.hypot(x - cx, y - cy)

      let alpha = 255
      if (dist > maxR) {
        alpha = 0
      } else if (dist > maxR - feather) {
        alpha = Math.round(((maxR - dist) / feather) * 255)
      }

      outBuf[idx * 4] = r
      outBuf[idx * 4 + 1] = g
      outBuf[idx * 4 + 2] = b
      outBuf[idx * 4 + 3] = alpha
    }
  }

  await sharp(outBuf, { raw: { width: w, height: h, channels: 4 } })
    .resize(finalSize, finalSize)
    .png()
    .toFile(path.join(outDir, outName))
  console.log(`Saved circle: ${outName}`)
}

// Helper: Flood fill background removal from corners
async function removeBgFlood(inputPath, outName, finalSize = 220, threshold = 230) {
  const img = sharp(inputPath)
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels } = info

  // Grid for visited/background
  const isBg = new Uint8Array(w * h)
  const queue = []

  // Check brightness
  const getBright = (x, y) => {
    const idx = (y * w + x) * channels
    return (data[idx] + data[idx + 1] + data[idx + 2]) / 3
  }

  // Push borders if bright
  for (let x = 0; x < w; x++) {
    if (getBright(x, 0) >= threshold) queue.push((0 * w + x))
    if (getBright(x, h - 1) >= threshold) queue.push(((h - 1) * w + x))
  }
  for (let y = 0; y < h; y++) {
    if (getBright(0, y) >= threshold) queue.push((y * w + 0))
    if (getBright(w - 1, y) >= threshold) queue.push((y * w + (w - 1)))
  }

  while (queue.length > 0) {
    const curr = queue.pop()
    if (isBg[curr]) continue
    isBg[curr] = 1

    const cx = curr % w
    const cy = Math.floor(curr / w)

    const neighbors = [
      [cx - 1, cy], [cx + 1, cy], [cx, cy - 1], [cx, cy + 1]
    ]

    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
        const nIdx = ny * w + nx
        if (!isBg[nIdx] && getBright(nx, ny) >= threshold) {
          queue.push(nIdx)
        }
      }
    }
  }

  const outBuf = Buffer.alloc(w * h * 4)
  for (let i = 0; i < w * h; i++) {
    outBuf[i * 4] = data[i * channels]
    outBuf[i * 4 + 1] = data[i * channels + 1]
    outBuf[i * 4 + 2] = data[i * channels + 2]
    outBuf[i * 4 + 3] = isBg[i] ? 0 : 255
  }

  await sharp(outBuf, { raw: { width: w, height: h, channels: 4 } })
    .trim()
    .resize(finalSize, finalSize, { fit: 'inside' })
    .png()
    .toFile(path.join(outDir, outName))
  console.log(`Saved flood bg: ${outName}`)
}

async function main() {
  const payasamSrc = path.join(artifactDir, 'traditional_payasam_uruli_1793434564076.jpg')
  const bowlsSrc = path.join(artifactDir, 'sambar_rasam_bowls_1793434535446.jpg')
  const idliVadaSrc = path.join(artifactDir, 'idli_vada_combo_1793434506281.jpg')
  const riceSrc = 'd:/Project/aadhancaterers/public/images/dishes/dish-rice.png'
  const feastSrc = 'd:/Project/aadhancaterers/src/assets/images/menu-hero-feast.png'
  const dosaSrc = 'd:/Project/aadhancaterers/public/images/dishes/dish-dosa.png'

  console.log('Extracting assets...')

  // 1. Sambar bowl
  await cropCircle(bowlsSrc, { left: 45, top: 270, width: 455, height: 455 }, 'sambar-bowl.png', 170, 6)

  // 2. Rasam bowl
  await cropCircle(bowlsSrc, { left: 512, top: 270, width: 455, height: 455 }, 'rasam-bowl.png', 160, 6)

  // 3. Payasam uruli
  await removeBgFlood(payasamSrc, 'payasam-uruli.png', 210, 225)

  // 4. Steamed rice
  await cropCircle(riceSrc, { left: 160, top: 160, width: 704, height: 704 }, 'rice-steamed.png', 280, 8)

  // 5. Medu Vada from idli_vada_combo
  await cropCircle(idliVadaSrc, { left: 405, top: 235, width: 190, height: 190 }, 'medu-vada.png', 160, 6)

  // 6. Curd / Chutney bowl from idli_vada_combo
  await cropCircle(idliVadaSrc, { left: 462, top: 536, width: 230, height: 230 }, 'curd-bowl.png', 150, 5)

  // 7. Biryani Handi from feastSrc (feast is 1672 x 941)
  // Biryani is around left: 1160, top: 350, width: 330, height: 260
  await cropCircle(feastSrc, { left: 1170, top: 355, width: 310, height: 250 }, 'biryani-pot.png', 240, 8)

  // 8. Gulab Jamun / Sweet from feastSrc (around left: 795, top: 615, width: 220, height: 200 or left: 1320, top: 615)
  await cropCircle(feastSrc, { left: 1335, top: 610, width: 220, height: 200 }, 'sweet-jamun.png', 150, 6)

  // 9. Crispy Appalam from feastSrc (bottom plate, left: 915, top: 835, width: 220, height: 160)
  await cropCircle(feastSrc, { left: 915, top: 825, width: 220, height: 170 }, 'appalam.png', 170, 6)

  // 10. Poriyal (side dish) from feastSrc (left: 1295, top: 750, width: 120, height: 110)
  await cropCircle(feastSrc, { left: 1295, top: 745, width: 120, height: 110 }, 'poriyal.png', 130, 4)

  // 11. Kootu (yellow veg) from feastSrc (left: 1165, top: 745, width: 130, height: 110)
  await cropCircle(feastSrc, { left: 1165, top: 745, width: 130, height: 110 }, 'kootu.png', 130, 4)

  // 12. Ghee rice / pulao from feastSrc (left: 585, top: 600, width: 280, height: 210)
  await cropCircle(feastSrc, { left: 590, top: 605, width: 275, height: 200 }, 'ghee-rice.png', 260, 8)

  // 13. Potato roast / fry from feastSrc (left: 695, top: 745, width: 160, height: 150)
  await cropCircle(feastSrc, { left: 700, top: 745, width: 155, height: 145 }, 'potato-roast.png', 150, 5)

  // 14. Vegetable curry from feastSrc (left: 1020, top: 480, width: 160, height: 140)
  await cropCircle(feastSrc, { left: 1020, top: 480, width: 160, height: 140 }, 'vegetable-curry.png', 150, 5)

  // 15. Dal Parippu cup from feastSrc (left: 935, top: 765, width: 150, height: 130)
  await cropCircle(feastSrc, { left: 935, top: 765, width: 150, height: 130 }, 'dal-cup.png', 150, 5)

  // 16. More Kuzhambu / Kadi (yellow gravy) from feastSrc (left: 1065, top: 880, width: 180, height: 130)
  await cropCircle(feastSrc, { left: 1060, top: 880, width: 180, height: 130 }, 'more-kuzhambu.png', 160, 5)

  // 17. Pickle (red spicy mango pickle) from feastSrc (left: 1520, top: 860, width: 85, height: 80)
  await cropCircle(feastSrc, { left: 1515, top: 855, width: 90, height: 85 }, 'pickle.png', 110, 4)

  // 18. Onion Raita (creamy curd with greens) from feastSrc (left: 1390, top: 800, width: 130, height: 110)
  await cropCircle(feastSrc, { left: 1390, top: 795, width: 130, height: 115 }, 'onion-raita.png', 140, 5)

  // 19. Brinjal gravy / Curry from feastSrc (left: 1345, top: 485, width: 140, height: 130)
  await cropCircle(feastSrc, { left: 1345, top: 485, width: 140, height: 130 }, 'brinjal-gravy.png', 150, 5)

  // 20. Bread Halwa / Ghee sweet from feastSrc (left: 1550, top: 665, width: 160, height: 150)
  await cropCircle(feastSrc, { left: 1545, top: 665, width: 160, height: 150 }, 'bread-halwa.png', 150, 5)

  // 21. Golden Cutlet from feastSrc (left: 510, top: 725, width: 220, height: 180)
  await cropCircle(feastSrc, { left: 515, top: 725, width: 210, height: 180 }, 'golden-cutlet.png', 160, 6)

  // 22. Aviyal (mixed vegetable in coconut) from feastSrc (left: 1080, top: 755, width: 130, height: 115)
  await cropCircle(feastSrc, { left: 1080, top: 755, width: 130, height: 115 }, 'aviyal.png', 130, 4)

  console.log('All food assets extracted successfully!')
}

main().catch(console.error)
