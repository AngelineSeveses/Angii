// Turns a photo into the About section's portrait: the person cut out of the
// background, set on a plain studio backdrop, and printed as a blue halftone
// (accent-blue dots on white paper, 45° screen), 4:5 at 1000 × 1250.
//
// Runs on a Mac with nothing to install (Vision and Core Image are built in):
//
//   swift scripts/halftone-portrait.swift photo.jpg public/images/portrait.png 280 440 336
//
// The three numbers are the crop in the photo's pixels: left, top and width
// (the height follows from 4:5). Aim for head and shoulders with the eyes a
// little above the middle. The settings below are the ones the current
// portrait was made with; each can be changed through an environment variable
// of the same name, e.g. ROT=0 swift scripts/halftone-portrait.swift ...
import CoreImage
import Foundation
import UniformTypeIdentifiers
import Vision

let args = CommandLine.arguments
guard args.count == 6, let cropX = Double(args[3]), let cropY = Double(args[4]), let cropW = Double(args[5]) else {
  print("usage: swift scripts/halftone-portrait.swift <photo> <out.png> <cropLeft> <cropTop> <cropWidth>")
  exit(1)
}
let env = ProcessInfo.processInfo.environment
func setting(_ name: String, _ fallback: Double) -> CGFloat { CGFloat(Double(env[name] ?? "") ?? fallback) }

let outW = 1000, outH = 1250
let cell = setting("CELL", 8) // dot spacing in output pixels
let angle = setting("ANGLE", 45) * .pi / 180 // screen angle
let rot = setting("ROT", -4) * .pi / 180 // turns the photo to level the head; counterclockwise is positive
let headX = setting("HEAD_X", 465), headY = setting("HEAD_Y", 600) // middle of the face in the photo: the turn and the backdrop's light centre on it
// Tones of the person: stretch LO..HI to black..white, then lighten the mid tones (GAMMA under 1) so the face prints with fine dots.
let lo = setting("LO", 0.08), hi = setting("HI", 0.88), gamma = setting("GAMMA", 0.75), clarity = setting("CLARITY", 0.45)
// Backdrop: light behind the head (BG), darker towards the edges (BG_EDGE) between radii R0 and R1, in photo pixels.
let bgIn = setting("BG", 0.92), bgEdge = setting("BG_EDGE", 0.55), r0 = setting("R0", 90), r1 = setting("R1", 380)
let ink = (43.0, 58.0, 247.0) // color.accent, #2B3AF7

let context = CIContext(options: [.workingColorSpace: CGColorSpace(name: CGColorSpace.sRGB)!])
guard let photo = CIImage(contentsOf: URL(fileURLWithPath: args[1]), options: [.applyOrientationProperty: true]) else {
  print("could not read \(args[1])")
  exit(1)
}
let extent = photo.extent
// Core Image puts the origin at the bottom left; the arguments count from the top.
let head = CGPoint(x: headX, y: extent.height - headY)

// 1. Cut the person out.
let segmentation = VNGeneratePersonSegmentationRequest()
segmentation.qualityLevel = .accurate
segmentation.outputPixelFormat = kCVPixelFormatType_OneComponent8
try VNImageRequestHandler(ciImage: photo, options: [:]).perform([segmentation])
guard let maskBuffer = segmentation.results?.first?.pixelBuffer else {
  print("no person found in the photo")
  exit(1)
}
var mask = CIImage(cvPixelBuffer: maskBuffer)
mask = mask.transformed(by: CGAffineTransform(scaleX: extent.width / mask.extent.width, y: extent.height / mask.extent.height))
mask = mask.applyingGaussianBlur(sigma: 1.2).cropped(to: extent)

// 2. Black and white, toned for print, on the backdrop.
let k = 1 / max(hi - lo, 0.01)
let person = photo
  .applyingFilter("CIPhotoEffectMono")
  .applyingFilter("CIColorMatrix", parameters: [
    "inputRVector": CIVector(x: k, y: 0, z: 0, w: 0),
    "inputGVector": CIVector(x: 0, y: k, z: 0, w: 0),
    "inputBVector": CIVector(x: 0, y: 0, z: k, w: 0),
    "inputBiasVector": CIVector(x: -lo * k, y: -lo * k, z: -lo * k, w: 0),
  ])
  .applyingFilter("CIColorClamp")
  .applyingFilter("CIGammaAdjust", parameters: ["inputPower": gamma])
  .applyingFilter("CIUnsharpMask", parameters: ["inputRadius": 8.0, "inputIntensity": clarity])
  .applyingFilter("CIUnsharpMask", parameters: ["inputRadius": 2.0, "inputIntensity": 0.6])
let backdrop = CIFilter(name: "CIRadialGradient", parameters: [
  "inputCenter": CIVector(x: head.x, y: head.y),
  "inputRadius0": r0,
  "inputRadius1": r1,
  "inputColor0": CIColor(red: bgIn, green: bgIn, blue: bgIn),
  "inputColor1": CIColor(red: bgEdge, green: bgEdge, blue: bgEdge),
])!.outputImage!.cropped(to: extent)
let composed = person
  .applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: backdrop, kCIInputMaskImageKey: mask])
  .transformed(by: CGAffineTransform(translationX: head.x, y: head.y).rotated(by: rot).translatedBy(x: -head.x, y: -head.y))

// 3. Crop and scale to the output size, then soften so each dot takes the
// average tone of its cell.
let cropH = cropW * 5 / 4
let crop = CGRect(x: cropX, y: extent.height - cropY - cropH, width: cropW, height: cropH)
let outRect = CGRect(x: 0, y: 0, width: outW, height: outH)
let toned = composed.cropped(to: crop).clampedToExtent()
  .transformed(by: CGAffineTransform(translationX: -crop.minX, y: -crop.minY))
  .applyingFilter("CILanczosScaleTransform", parameters: ["inputScale": CGFloat(outW) / cropW, "inputAspectRatio": 1.0])
  .applyingGaussianBlur(sigma: Double(cell) * 0.35)
  .cropped(to: outRect)

let gray = CGColorSpaceCreateDeviceGray()
let tones = CGContext(data: nil, width: outW, height: outH, bitsPerComponent: 8, bytesPerRow: outW, space: gray, bitmapInfo: CGImageAlphaInfo.none.rawValue)!
tones.draw(context.createCGImage(toned, from: outRect)!, in: outRect)
let tone = tones.data!.bindMemory(to: UInt8.self, capacity: outW * outH) // top row first
func lightness(_ x: CGFloat, _ y: CGFloat) -> CGFloat {
  let xi = min(max(Int(x), 0), outW - 1), yi = min(max(Int(y), 0), outH - 1)
  return CGFloat(tone[yi * outW + xi]) / 255
}

// 4. The dots, drawn as ink coverage (black = full ink) on a grid turned by the screen angle.
let plate = CGContext(data: nil, width: outW, height: outH, bitsPerComponent: 8, bytesPerRow: outW, space: gray, bitmapInfo: CGImageAlphaInfo.none.rawValue)!
plate.setFillColor(gray: 1, alpha: 1)
plate.fill(outRect)
plate.setFillColor(gray: 0, alpha: 1)
plate.translateBy(x: 0, y: CGFloat(outH))
plate.scaleBy(x: 1, y: -1)
let c = cos(angle), s = sin(angle)
let reach = Int(CGFloat(max(outW, outH)) * 1.5 / cell)
let mid = CGPoint(x: CGFloat(outW) / 2, y: CGFloat(outH) / 2)
for i in -reach...reach {
  for j in -reach...reach {
    let u = CGFloat(i) * cell, v = CGFloat(j) * cell
    let x = mid.x + u * c - v * s, y = mid.y + u * s + v * c
    if x < -cell || y < -cell || x > CGFloat(outW) + cell || y > CGFloat(outH) + cell { continue }
    let d = 1 - lightness(x, y)
    // The dot covers as much of its cell as the tone is dark, until the dots
    // touch (78.5%); past that they grow into the corners so the darkest
    // areas print solid.
    let r = d <= .pi / 4 ? cell * (d / .pi).squareRoot() : cell * (0.5 + (d - .pi / 4) / (1 - .pi / 4) * 0.21)
    if r < cell * 0.07 { continue }
    plate.fillEllipse(in: CGRect(x: x - r, y: y - r, width: 2 * r, height: 2 * r))
  }
}

// 5. Save as an indexed PNG whose 8 colours run from blue ink to white paper:
// the two colours and the smoothed steps between them, a quarter of the size
// of a full-colour PNG.
let levels = 8
let coverage = plate.data!.bindMemory(to: UInt8.self, capacity: outW * outH)
var pixels = [UInt8](repeating: 0, count: outW * outH)
for p in 0..<(outW * outH) { pixels[p] = UInt8((Int(coverage[p]) * (levels - 1) + 127) / 255) }
var palette = [UInt8]()
for l in 0..<levels {
  let t = Double(l) / Double(levels - 1) // 0 = ink, 1 = paper
  for channel in [ink.0, ink.1, ink.2] { palette.append(UInt8((channel + (255 - channel) * t).rounded())) }
}
let srgb = CGColorSpace(name: CGColorSpace.sRGB)!
let indexed = CGImage(
  width: outW, height: outH, bitsPerComponent: 8, bitsPerPixel: 8, bytesPerRow: outW,
  space: CGColorSpace(indexedBaseSpace: srgb, last: levels - 1, colorTable: palette)!,
  bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.none.rawValue),
  provider: CGDataProvider(data: Data(pixels) as CFData)!, decode: nil, shouldInterpolate: false, intent: .defaultIntent
)!
let out = CGImageDestinationCreateWithURL(URL(fileURLWithPath: args[2]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(out, indexed, nil)
CGImageDestinationFinalize(out)
print("saved \(args[2]) (\(outW) × \(outH))")
