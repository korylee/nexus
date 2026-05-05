import { describe, expect, it } from 'vitest'
import { resolveAutoGrow } from './autoGrow'

describe('view autoGrow resolveAutoGrow', () => {
  it('内容仍在页面内时不应提前扩容', () => {
    const result = resolveAutoGrow({
      autoGrow: {
        enabled: true,
        growPadding: 40,
        growStep: 50,
        maxWidth: 4000,
        maxHeight: 4000,
      },
      content: { x: 100, y: 100, w: 200, h: 120 },
      current: { width: 1200, height: 800 },
      page: { width: 1200, height: 800 },
    })

    expect(result).toEqual({
      width: 1200,
      height: 800,
      offsetX: 0,
      offsetY: 0,
    })
  })

  it('内容向左上越界时应产出尺寸与原点补偿', () => {
    const result = resolveAutoGrow({
      autoGrow: {
        enabled: true,
        growPadding: 40,
        growStep: 50,
        maxWidth: 4000,
        maxHeight: 4000,
      },
      content: { x: -260, y: -260, w: 300, h: 240 },
      current: { width: 1200, height: 800 },
      page: { width: 1200, height: 800 },
    })

    expect(result).toEqual({
      width: 1500,
      height: 1100,
      offsetX: 300,
      offsetY: 300,
    })
  })
})

