// Land mask for Europe, North Africa and the Middle East, sampled at 0.9°.
// Stored as "row:startCol-endCol,..." runs to keep the payload tiny (~1 KB).
const RUNS =
  "0:5-5,8-10,23-24,28-32,38-93;1:8-9,23-24,27-29,37-93;2:5-6,8-11,23-25,37-93;3:3-7,10-12,23-25,28-28,32-93;4:3-6,10-13,22-93;5:3-6,9-15,20-93;6:2-3,10-14,18-93;7:9-9,11-12,16-93;8:14-93;9:12-93;10:9-93;11:12-55,57-93;12:12-47,50-52,56-93;13:13-27,29-46,51-53,55-93;14:12-22,24-27,31-45,51-51,56-93;15:5-7,12-21,25-28,32-45,58-93;16:4-16,26-28,34-44,60-93;17:4-16,28-31,36-44,50-52,60-93;18:4-14,23-24,30-32,35-40,43-43,46-93;19:4-13,18-18,23-24,31-31,36-38,43-93;20:3-13,15-15,23-23,32-32,37-38,44-93;21:4-12,28-28,30-31,38-38,44-93;22:4-11,24-24,29-30,38-38,44-93;23:7-7,15-25,46-47,50-50,54-93;24:7-7,10-10,12-25,40-41,51-51,54-93;25:7-24,54-93;26:5-25,53-93;27:4-29,37-38,53-93;28:3-30,36-41,52-93;29:3-33,36-45,47-93;30:3-67,70-93;31:2-49,51-51,53-66,70-93;32:1-67,71-93;33:0-50,54-68,72-93;34:0-51,54-69,77-93;35:0-51,55-70,79-93;36:0-52,55-70,75-76,89-93;37:0-52,57-77,89-93;38:0-53,57-79,92-93;39:0-54,57-79,91-93;40:0-54,57-78,92-92;41:0-54,59-77;42:0-54,59-77;43:0-55,60-76;44:0-56,61-74;45:0-56,61-71;46:0-58,61-71;47:0-58,62-68;48:0-60,62-66;49:0-60,62-63;50:0-61;51:0-61,66-70;52:0-69;53:0-69;54:0-69"

/** [longitude, latitude] of every land cell. */
export function landCells(): [number, number][] {
  const out: [number, number][] = []
  for (const row of RUNS.split(";")) {
    const [j, runs] = row.split(":")
    for (const run of runs.split(",")) {
      const [a, b] = run.split("-").map(Number)
      for (let i = a; i <= b; i++) out.push([-12 + i * 0.9, 57 - Number(j) * 0.9])
    }
  }
  return out
}

export const CITIES: Record<string, [number, number]> = {
  madrid: [-3.7, 40.4],
  paris: [2.35, 48.85],
  berlin: [13.4, 52.5],
  milan: [9.2, 45.5],
  warsaw: [21, 52.2],
  belgrade: [20.46, 44.8],
  istanbul: [29, 41],
  mersin: [34.6, 36.8],
  damascus: [36.3, 33.5],
  amman: [35.9, 31.95],
  baghdad: [44.4, 33.3],
  riyadh: [46.7, 24.7],
  dammam: [50.1, 26.4],
  dubai: [55.3, 25.2],
  cairo: [31.2, 30],
  algiers: [3.06, 36.75],
}

/** Lanes drawn on the globe: [from, to]. */
export const LANES: [string, string][] = [
  ["berlin", "istanbul"],
  ["paris", "istanbul"],
  ["milan", "istanbul"],
  ["belgrade", "istanbul"],
  ["madrid", "istanbul"],
  ["warsaw", "istanbul"],
  ["istanbul", "amman"],
  ["mersin", "amman"],
  // The Gulf corridor, both ways: the Gulf runs through Amman to Damascus and
  // on to Istanbul and Europe, which is what makes Jordan the land bridge.
  ["dubai", "dammam"],
  ["dammam", "riyadh"],
  ["riyadh", "amman"],
  ["amman", "damascus"],
  ["damascus", "istanbul"],
  ["amman", "baghdad"],
  ["amman", "cairo"],
  ["amman", "algiers"],
]
