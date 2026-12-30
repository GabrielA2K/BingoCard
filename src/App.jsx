import { useEffect, useRef, useState } from 'react'
import { Icon } from "@iconify/react";
import Icons from './Icons';


// Cells are stored column by column: index = column * 5 + row
const LETTERS = ['B', 'I', 'N', 'G', 'O']
const FREE = 12
const COLORS = { black: '#26262b', red: '#c62828', orange: '#c25400', green: '#1f7a3a', blue: '#1d5fbf',
  indigo: '#3f3d9e', pink: '#c2316f', brown: '#795038' }
const MARKERS = ['#e11d2e', '#f97316', '#16a34a', '#2563eb', '#9333ea', '#db2777']
const ALL = [...Array(25).keys()]
const five = [0, 1, 2, 3, 4]
const PRESETS = {
  'Any row': five.map(r => five.map(c => c * 5 + r)),
  'Any column': five.map(c => five.map(r => c * 5 + r)),
  'Any diagonal': [five.map(i => i * 6), five.map(i => i * 5 + 4 - i)],
  'Four corners': [[0, 4, 20, 24]],
  'X shape': [[0, 6, 12, 18, 24, 4, 8, 16, 20]],
  Blackout: [ALL],
}

const newCard = () => ({ id: Date.now(), color: 'black', nums: Array(25).fill(null), marks: [] })
const nextEmpty = card => ALL.find(i => i !== FREE && card.nums[i] === null)
const complete = card => nextEmpty(card) === undefined

function load() {
  try {
    const s = JSON.parse(localStorage.getItem('bingo'))
    if (s?.cards?.length) return s
  } catch {}
  return { cards: [newCard()], playing: false, picked: [], custom: {}, marker: MARKERS[0], view: 'grid', rotated: false }
}


const Mini = ({ on }) => (
  <span className="mini">{ALL.map(i => <i key={i} className={on(i) ? 'on' : ''} />)}</span>
)

const Modal = ({ title, onClose, children }) => (
  <div className="overlay" onClick={onClose}>
    <div className="modal" role="dialog" aria-label={title} onClick={e => e.stopPropagation()}>
      <h2>{title}</h2>{children}
    </div>
  </div>
)

export default function App() {
  const [s, setS] = useState(load)
  const [current, setCurrent] = useState(0)
  const [editing, setEditing] = useState(null)
  const [modal, setModal] = useState(null) // patterns | custom | settings | win
  const [draft, setDraft] = useState([])
  const [winText, setWinText] = useState('')
  const [inGame, setInGame] = useState(false)
  const refs = useRef({})
  const set = patch => setS(p => ({ ...p, ...patch }))
  const updateCard = (id, fn) => setS(p => ({ ...p, cards: p.cards.map(c => c.id === id ? { ...c, ...fn(c) } : c) }))

  useEffect(() => { try { localStorage.setItem('bingo', JSON.stringify(s)) } catch {} }, [s])

  const card = s.cards[current] || s.cards[0]
  const patterns = { ...PRESETS, ...s.custom }
  const allReady = s.cards.every(complete)

  // Every completed line, as "Card 1: Any row" (keyed so each line is announced once)
  const wins = !s.playing ? [] : s.cards.flatMap((c, n) => s.picked.flatMap(name =>
    (patterns[name] || []).flatMap((line, l) =>
      line.every(i => i === FREE || c.marks.includes(i))
        ? [{ key: `${c.id}|${name}|${l}`, text: `Card ${n + 1}: ${name}` }] : [])))
  const seen = useRef(null)
  if (seen.current === null) seen.current = new Set(wins.map(w => w.key))
  const winKeys = wins.map(w => w.key).join()
  useEffect(() => {
    const fresh = wins.filter(w => !seen.current.has(w.key))
    seen.current = new Set(wins.map(w => w.key))
    if (fresh.length) {
      setWinText([...new Set(fresh.map(w => w.text))].join(', '))
      setModal('win')
      navigator.vibrate?.([200, 100, 200])
    }
  }, [winKeys])

  const addCard = () => { set({ cards: [...s.cards, newCard()] }); setCurrent(s.cards.length) }
  const removeCard = () => {if (confirm('Remove Card?')) {set({ cards: s.cards.filter(c => c.id !== card.id) }); setCurrent(0)} }

  function assign(n) {
    const nums = card.nums.map((v, i) => i === editing ? n : v)
    const wasEmpty = card.nums[editing] === null
    updateCard(card.id, () => ({ nums }))
    const next = nextEmpty({ nums })
    setEditing(wasEmpty && next !== undefined ? next : null)
  }

  function togglePattern(name) {
    const on = s.picked.includes(name)
    const picked = on ? s.picked.filter(p => p !== name)
      : name === 'Blackout' ? [name] : [...s.picked.filter(p => p !== 'Blackout'), name]
    set({ picked })
  }

  function saveCustom() {
    let n = 1
    while (s.custom[`Custom ${n}`]) n++
    const name = `Custom ${n}`
    set({ custom: { ...s.custom, [name]: [draft] }, picked: [...s.picked.filter(p => p !== 'Blackout'), name] })
    setModal('patterns')
  }

  function deleteCustom(name) {
    const { [name]: _, ...custom } = s.custom
    set({ custom, picked: s.picked.filter(p => p !== name) })
  }

  function Card({ card, onCell, canPress, active, scale, noRemove }) {
  return (
    <div className="card" style={{ '--card': COLORS[card.color], '--scale': scale||1 }}>
      {(s.playing || noRemove) ? <></> : <button id='removeCardBtn' onClick={removeCard}><Icons icon="close" height={20}/></button>}
      
      <div className="letters">{LETTERS.map(l => <b key={l}>{l}</b>)}</div>
      <div className="cells">
        {ALL.map(i => {
          const free = i === FREE
          const marked = card.marks.includes(i)
          return (
            <button key={i} disabled={free || !canPress(i)} onClick={() => onCell(i)}
              aria-pressed={marked} aria-label={`${LETTERS[Math.floor(i / 5)]} ${free ? 'free' : card.nums[i] ?? 'empty'}`}
              className={`cell ${marked ? 'marked' : ''} ${active === i ? 'next' : ''} ${free ? 'free' : ''}`}>
              <span>{free ? '★' : card.nums[i]}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

  const col = editing === null ? 0 : Math.floor(editing / 5)

  return (
    <div className={`app ${s.rotated ? 'rotated' : ''}`}>
      <header>
        {!s.playing ? <>
          {/* <button onClick={addCard} disabled={!allReady}>+ Add card</button> */}
          {s.cards.length >= 1 && <div className="row no-scrollbar" id='cardSelector'>
            {s.cards.map((c, n) => (
              <button key={c.id} className={c.id === card.id ? 'sel' : ''} onClick={() => setCurrent(n)}>Card {n + 1}</button>
            ))}
            <button className='headIconBtn' onClick={addCard} disabled={!allReady}><Icons icon="add" height={20}/></button>
          </div>}
          <span className="spacer" />
        </> : <>
          <button className='headIconBtn' onClick={() => {set({ playing: false }); set({ rotated: false })}}><Icons icon="back" height={24}/></button>
          <span className="spacer" />
          <button className='headIconBtn newRound' onClick={() => {
            if (confirm('Clear all marks and start a new round?')) set({ cards: s.cards.map(c => ({ ...c, marks: [] })) })
          }}><Icons icon='replay' height={24} /></button>
          <button className='headIconBtn' onClick={() => set({ view: s.view === 'grid' ? 'scroll' : 'grid' })}>
            {s.view === 'grid' ? <Icons icon="horizontal" height={24}/> : <Icons icon="grid" height={24}/>}
          </button>
          {s.cards.length > 0 && <button className="headIconBtn" onClick={() => set({ rotated: !s.rotated })}><Icons icon="rotate" height={24}/></button>}
        </>}
        <button className='headIconBtn' onClick={() => setModal('settings')}><Icons icon='settings' height={24} /></button>
      </header>

      {s.playing ? <>
        {
          (s.cards.length > 3 || s.view != "grid") ? <>
            <nav className="bar">
            {s.cards.map((c, n) => (
              <button key={c.id} style={{ '--card': COLORS[c.color] }} aria-label={`Show card ${n + 1}`}
                onClick={() => {refs.current[c.id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); console.log(s)}}>
                <Mini on={i => i === FREE || c.marks.includes(i)} />
              </button>
            ))}
          </nav>
          </> : <></>
        }
        
        <main className={s.view + " cardslength-" + s.cards.length + "-" + (s.rotated?"rotated":"notrotated")}>
          {s.cards.map((c, n) => (
            <section key={c.id} ref={el => (refs.current[c.id] = el)}>
              <small>Card {n + 1}</small>
              <Card card={c} canPress={() => true} scale={(s.cards.length <= 2 && s.rotated == true) ? 1.25 : 1}
                onCell={i => updateCard(c.id, x => ({ marks: x.marks.includes(i) ? x.marks.filter(m => m !== i) : [...x.marks, i] }))} />
            </section>
          ))}
        </main>
        {/* <footer><button className="play" onClick={() => {
          if (confirm('Clear all marks and start a new round?')) set({ cards: s.cards.map(c => ({ ...c, marks: [] })) })
        }}>New round</button></footer> */}
      </> : <>
        <main className="setup">
          {/* {s.cards.length >= 1 && <div className="row" id='cardSelector'>
            {s.cards.map((c, n) => (
              <button key={c.id} className={c.id === card.id ? 'sel' : ''} onClick={() => setCurrent(n)}>Card {n + 1}</button>
            ))}
            <button className='headIconBtn' onClick={addCard} disabled={!allReady}><Icon icon="mingcute:add-fill" height={20}/></button>
          </div>} */}
          <div className="spacing"></div>
          <Card card={card} active={nextEmpty(card)} onCell={setEditing}
            canPress={i => card.nums[i] !== null || i === nextEmpty(card)} />
          
          <p id='instructions'>{complete(card) ? 'Card ready. Tap any number to change it.' : 'Tap the glowing square to add a number.'}</p>
          <div className="row">
            {Object.entries(COLORS).map(([name, hex]) => (
              <button key={name} aria-label={name} title={name} style={{ background: hex }}
                className={`swatch ${card.color === name ? 'sel' : ''}`} onClick={() => updateCard(card.id, () => ({ color: name }))} />
            ))}
          </div>
        </main>
        <footer><button className="play" disabled={!allReady} onClick={() => setModal('patterns')}>Play</button></footer>
      </>}

      {editing !== null && <Modal title={`${LETTERS[col]}, square ${editing % 5 + 1}`} onClose={() => setEditing(null)}>
        <div className="minicard">
            <Card scale={0.6} card={card} onCell={setEditing}
            canPress={i => card.nums[i] !== null || i === nextEmpty(card)} noRemove={true} />
        </div>

        <div className="numbers">
          {[...Array(15)].map((_, k) => {
            const n = col * 15 + k + 1
            const used = card.nums.includes(n) && card.nums[editing] !== n
            return <button key={n} disabled={used} className={card.nums[editing] === n ? 'sel' : ''} onClick={() => assign(n)}>{n}</button>
          })}
        </div>
        <button onClick={() => setEditing(null)}>Close</button>
      </Modal>}

      {modal === 'patterns' && <Modal title="How do you win?" onClose={() => setModal(null)}>
        <p>Pick one or more. Blackout is played on its own.</p>
        <div className="patterns">
          {Object.entries(patterns).map(([name, lines]) => (
            <div key={name}>
              <button className={s.picked.includes(name) ? 'sel' : ''} aria-pressed={s.picked.includes(name)} onClick={() => togglePattern(name)}>
                <Mini on={i => lines[Math.floor((lines.length - 1) / 2)].includes(i)} />{name}
              </button>
              {s.custom[name] && <button onClick={() => deleteCustom(name)}>Delete</button>}
            </div>
          ))}
        </div>
        <button onClick={() => { setDraft([]); setModal('custom') }}>Create pattern</button>
        <button className="play" disabled={!s.picked.length}
          onClick={() => { seen.current = new Set(); set({ playing: true }); setModal(null) }}>Start game</button>
      </Modal>}

      {modal === 'custom' && <Modal title="Draw your pattern" onClose={() => setModal('patterns')}>
        <div className="draw">
          {ALL.map(i => <button key={i} className={draft.includes(i) ? 'sel' : ''} aria-pressed={draft.includes(i)}
            onClick={() => setDraft(d => d.includes(i) ? d.filter(x => x !== i) : [...d, i])}>{i === FREE ? '★' : ''}</button>)}
        </div>
        <button onClick={() => setModal('patterns')}>Cancel</button>
        <button className="play" disabled={!draft.some(i => i !== FREE)} onClick={saveCustom}>Save pattern</button>
      </Modal>}

      {modal === 'settings' && <Modal title="Marker color" onClose={() => setModal(null)}>
        <div className="row">
          {MARKERS.map(m => <button key={m} aria-label={m} className={`swatch ${s.marker === m ? 'sel' : ''}`}
            style={{ background: m }} onClick={() => set({ marker: m })} />)}
          <input type="color" aria-label="Custom color" value={s.marker} onChange={e => set({ marker: e.target.value })} />
        </div>
        <button onClick={() => setModal(null)}>Done</button>
      </Modal>}

      {modal === 'win' && <>
        <Modal title="BINGO!" onClose={() => setModal(null)}>
          <p>You won with {winText}.</p>
          <button className="play" onClick={() => setModal(null)}>Keep playing</button>
        </Modal>
        <div className="confetti" aria-hidden="true">
          {[...Array(90)].map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`,
            background: `hsl(${i * 47} 90% 60%)`, animationDelay: `${(i % 15) * 0.12}s`, animationDuration: `${2 + (i % 7) * 0.3}s` }} />)}
        </div>
      </>}
      <style>{`:root{--marker:${s.marker}}`}</style>
    </div>
  )
}
