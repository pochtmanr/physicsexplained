// Draws one still of the wormhole on this Mac's GPU. Run by render-wormhole.ts:
//   swift render-wormhole.swift <shader.metal> <uniforms.bin> <table.bin> <columns> <width> <height> <out.png> <image>...
import CoreGraphics
import Foundation
import ImageIO
import Metal
import UniformTypeIdentifiers

let a = CommandLine.arguments
let source = try String(contentsOfFile: a[1], encoding: .utf8)
let uniforms = try Data(contentsOf: URL(fileURLWithPath: a[2]))
let table = try Data(contentsOf: URL(fileURLWithPath: a[3]))
let columns = Int(a[4])!, width = Int(a[5])!, height = Int(a[6])!

let device = MTLCreateSystemDefaultDevice()!
let library = try device.makeLibrary(source: source, options: nil)
let pipeline = try device.makeComputePipelineState(function: library.makeFunction(name: "still")!)
let td = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba32Float, width: columns, height: 1, mipmapped: false)
let tableTexture = device.makeTexture(descriptor: td)!
table.withUnsafeBytes {
    tableTexture.replace(region: MTLRegionMake2D(0, 0, columns, 1), mipmapLevel: 0, withBytes: $0.baseAddress!, bytesPerRow: columns * 16)
}
let od = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba8Unorm, width: width, height: height, mipmapped: false)
od.usage = [.shaderWrite, .shaderRead]
od.storageMode = .shared
let out = device.makeTexture(descriptor: od)!
let queue = device.makeCommandQueue()!
// Each image: width and height, then its pixels.
let images: [MTLTexture] = try a.dropFirst(8).map { path in
    let data = try Data(contentsOf: URL(fileURLWithPath: path))
    return data.withUnsafeBytes { raw in
        let w = Int(raw.load(as: UInt32.self)), h = Int(raw.load(fromByteOffset: 4, as: UInt32.self))
        let d = MTLTextureDescriptor.texture2DDescriptor(pixelFormat: .rgba8Unorm, width: w, height: h, mipmapped: true)
        let texture = device.makeTexture(descriptor: d)!
        texture.replace(region: MTLRegionMake2D(0, 0, w, h), mipmapLevel: 0, withBytes: raw.baseAddress! + 8, bytesPerRow: w * 4)
        return texture
    }
}
if !images.isEmpty {
    let mips = queue.makeCommandBuffer()!
    let blit = mips.makeBlitCommandEncoder()!
    for texture in images { blit.generateMipmaps(for: texture) }
    blit.endEncoding()
    mips.commit()
}
let buffer = queue.makeCommandBuffer()!
let encoder = buffer.makeComputeCommandEncoder()!
encoder.setComputePipelineState(pipeline)
uniforms.withUnsafeBytes { encoder.setBytes($0.baseAddress!, length: uniforms.count, index: 0) }
encoder.setTexture(tableTexture, index: 0)
encoder.setTexture(out, index: 1)
for (i, texture) in images.enumerated() { encoder.setTexture(texture, index: i + 2) }
encoder.dispatchThreads(
    MTLSize(width: width, height: height, depth: 1), threadsPerThreadgroup: MTLSize(width: 8, height: 8, depth: 1))
encoder.endEncoding()
buffer.commit()
buffer.waitUntilCompleted()
if let error = buffer.error { fatalError("\(error)") }
print("gpu ms", (buffer.gpuEndTime - buffer.gpuStartTime) * 1000)

var pixels = [UInt8](repeating: 0, count: width * height * 4)
out.getBytes(&pixels, bytesPerRow: width * 4, from: MTLRegionMake2D(0, 0, width, height), mipmapLevel: 0)
let context = CGContext(
    data: &pixels, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
    space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
let file = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[7]) as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(file, context.makeImage()!, nil)
CGImageDestinationFinalize(file)
