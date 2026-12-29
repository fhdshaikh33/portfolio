// The SF monogram: two heavy letters with matching cut corners, on a 118 x 80 grid.
export const S = [[14, 0], [57, 0], [57, 23], [41, 23], [41, 16], [16, 16], [16, 32], [46, 32], [57, 43], [57, 66], [43, 80], [0, 80], [0, 57], [16, 57], [16, 64], [41, 64], [41, 48], [11, 48], [0, 37], [0, 14]]
export const F = [[80, 0], [118, 0], [118, 16], [82, 16], [82, 32], [109, 32], [109, 48], [82, 48], [82, 80], [66, 80], [66, 14]]
export const slant = ([x, y]) => [x + (80 - y) * .16, y]
export const path = pts => 'M' + pts.map(p => slant(p).map(n => +n.toFixed(2)).join(' ')).join('L') + 'Z'
