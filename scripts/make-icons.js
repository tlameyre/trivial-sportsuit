// Draws the PWA icons (lime "TS" disc on ink). macOS only:
// osascript -l JavaScript scripts/make-icons.js
ObjC.import('AppKit')

function color(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return $.NSColor.colorWithSRGBRedGreenBlueAlpha(r, g, b, 1)
}

function draw(size) {
  const rep = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(
    null, size, size, 8, 4, true, false, $.NSCalibratedRGBColorSpace, 0, 0)
  $.NSGraphicsContext.setCurrentContext($.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep))
  color('1C1C1F').setFill
  $.NSBezierPath.fillRect($.NSMakeRect(0, 0, size, size))
  color('E2F163').setFill
  // Kept inside the maskable safe zone
  $.NSBezierPath.bezierPathWithOvalInRect($.NSMakeRect(size * 0.17, size * 0.17, size * 0.66, size * 0.66)).fill
  const text = $('TS')
  const attributes = $.NSMutableDictionary.alloc.init
  attributes.setObjectForKey($.NSFont.systemFontOfSizeWeight(size * 0.26, 0.6), $.NSFontAttributeName)
  attributes.setObjectForKey(color('1C1C1F'), $.NSForegroundColorAttributeName)
  const box = text.sizeWithAttributes(attributes)
  text.drawAtPointWithAttributes($.NSMakePoint((size - box.width) / 2, (size - box.height) / 2), attributes)
  rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $()).writeToFileAtomically(`public/icons/icon-${size}.png`, true)
}

;[192, 512].forEach(draw)
