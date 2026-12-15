import { useEffect, useRef, useState } from 'react'

// Decorative capture window. Uses reserved documentation IP ranges only
// (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24), so nothing here is a real host.
const INTERNAL = ['192.168.1.12', '192.168.1.23', '192.168.1.40', '192.168.1.57']
const EXTERNAL = ['198.51.100.7', '198.51.100.82', '203.0.113.19', '192.0.2.15']
const ATTACKER = '203.0.113.44'
const MAX_ROWS = 8

const pick = (list) => list[Math.floor(Math.random() * list.length)]

const KINDS = [
  { proto: 'TCP', info: () => pick(['ACK len=1448', 'PSH,ACK len=312', 'SYN to port 443', 'FIN,ACK']) },
  { proto: 'TLS', info: () => pick(['Client Hello', 'Server Hello', 'Application Data']) },
  { proto: 'DNS', info: () => pick(['Query A cdn.example.net', 'Response A api.example.org', 'Query AAAA example.com']) },
  { proto: 'UDP', info: () => `len=${pick([64, 96, 128, 512])}` },
  { proto: 'ARP', info: () => 'Who has 192.168.1.1?' },
  { proto: 'ICMP', info: () => pick(['Echo request', 'Echo reply']) },
]

function makePacket(id, time) {
  if (id % 11 === 0) {
    return { id, time, src: ATTACKER, dst: INTERNAL[0], proto: 'TCP', info: 'SYN burst: 40 ports in 2s', flag: true }
  }
  const kind = pick(KINDS)
  const outbound = Math.random() > 0.45
  const local = pick(INTERNAL)
  const remote = pick(EXTERNAL)
  return {
    id,
    time,
    src: outbound ? local : remote,
    dst: outbound ? remote : local,
    proto: kind.proto,
    info: kind.info(),
    flag: false,
  }
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function PacketStream() {
  const nextId = useRef(8)
  const clock = useRef(3.2)
  const [rows, setRows] = useState(() => Array.from({ length: 7 }, (_, i) => makePacket(i + 1, i * 0.45)))

  useEffect(() => {
    if (reducedMotion()) return undefined
    const timer = setInterval(() => {
      clock.current += 0.2 + Math.random()
      const packet = makePacket(nextId.current++, clock.current)
      setRows((prev) => [...prev.slice(-(MAX_ROWS - 1)), packet])
    }, 1100)
    return () => clearInterval(timer)
  }, [])

  const total = rows.length ? rows[rows.length - 1].id : 0
  const flagged = rows.filter((r) => r.flag).length

  return (
    <figure className="capture" aria-label="Decorative simulation of a live packet capture">
      <div className="capture-bar">
        <span className="capture-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="capture-title">sniffer.py on eth0</span>
        <span className="capture-live"><span className="pulse" aria-hidden="true" /> capturing</span>
      </div>

      <div className="capture-table" aria-hidden="true">
        <div className="capture-row capture-head">
          <span className="c-time">Time</span>
          <span>Source</span>
          <span className="c-dst">Destination</span>
          <span>Proto</span>
          <span className="c-info">Info</span>
        </div>
        {rows.map((r) => (
          <div key={r.id} className={`capture-row proto-${r.proto.toLowerCase()} ${r.flag ? 'is-flagged' : ''}`}>
            <span className="c-time">{r.time.toFixed(3)}</span>
            <span>{r.src}</span>
            <span className="c-dst">{r.dst}</span>
            <span className="c-proto">{r.proto}</span>
            <span className="c-info">{r.info}</span>
          </div>
        ))}
      </div>

      <figcaption className="capture-foot">
        <span>{total} packets seen</span>
        <span className={flagged ? 'foot-flag' : ''}>{flagged} flagged</span>
      </figcaption>
    </figure>
  )
}
