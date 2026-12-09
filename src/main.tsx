import './styles.css'
import { useEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft02Icon, ArrowRight02Icon, Cancel01Icon, ShoppingCart01Icon } from '@hugeicons/core-free-icons'

import { GlassActionButton, GlassButton, GlassTabs } from '@/components/liquid-glass'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { api } from './gallery.js'

// The gallery (three.js) tells the glass controls what is going on through window events.
function useG<T>(name: string, initial: T) {
  const [v, setV] = useState<T>(initial)
  useEffect(() => {
    const on = (e: Event) => setV((e as CustomEvent).detail)
    window.addEventListener('g:' + name, on)
    return () => window.removeEventListener('g:' + name, on)
  }, [name])
  return v
}

const Tabs = () => {
  const view = useG('view', 'room')
  useEffect(() => { document.documentElement.dataset.view = view }, [view])
  return (
    <GlassTabs
      aria-label="Sections"
      size="lg"
      highlightClassName={view === 'room' ? 'bg-white/25' : 'bg-black/10'}
      value={view === 'about' ? 'about' : 'room'}
      onValueChange={(v: string) => api.go(v)}
      options={[
        { value: 'room', label: 'Gallery' },
        { value: 'about', label: 'About' },
      ]}
    />
  )
}

const Arrows = () => (
  <>
    <GlassButton tint={0} size="lg" aria-label="Previous" className="w-12 px-0!" icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} onClick={() => api.prev()} />
    <GlassButton tint={0} size="lg" aria-label="Next" className="w-12 px-0!" icon={<HugeiconsIcon icon={ArrowRight02Icon} />} onClick={() => api.next()} />
  </>
)

const Cart = () => {
  const n = useG('cart', 0)
  return (
    <GlassButton tint={0} size="sm" aria-label="Cart" icon={<HugeiconsIcon icon={ShoppingCart01Icon} />} onClick={() => api.openBag()}>
      {n > 0 ? n : null}
    </GlassButton>
  )
}

const Back = () => {
  const view = useG('view', 'room')
  if (view === 'room') return null
  return (
    <GlassButton tint={0} size="sm" icon={<HugeiconsIcon icon={ArrowLeft02Icon} />} onClick={() => api.go('room')}>
      Back
    </GlassButton>
  )
}

const Ent = () => (
  <GlassButton tint={0} size="md" className="text-white" iconPosition="end" icon={<HugeiconsIcon icon={ArrowRight02Icon} />} onClick={() => api.go('list')}>
    View all works
  </GlassButton>
)

const Frame = () => {
  const p = useG<{ i: number; enquire: boolean } | null>('print', null)
  const [on, setOn] = useState(true)
  useEffect(() => setOn(true), [p])
  return <Switch key={p?.i} label="Framed" checked={on} onChange={(v) => { setOn(v); api.setFramed(v) }} />
}

const Add = () => {
  const p = useG<{ i: number; enquire: boolean } | null>('print', null)
  return (
    <GlassActionButton
      resetKey={p?.i}
      size="lg"
      material="tinted"
      className="w-full bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950"
      pendingLabel={p?.enquire ? 'Opening' : 'Adding'}
      successLabel={p?.enquire ? 'Opened' : 'Added'}
      onAction={() => api.addToCart()}
    >
      {p?.enquire ? 'Enquire' : 'Add to cart'}
    </GlassActionButton>
  )
}

const Close = () => <GlassButton tint={0} size="sm" aria-label="Close cart" className="w-8 px-0!" icon={<HugeiconsIcon icon={Cancel01Icon} />} onClick={() => api.closeBag()} />

const Checkout = () => (
  <GlassButton size="lg" material="tinted" className="w-full bg-neutral-900 text-white" onClick={() => { api.closeBag(); api.go('about') }}>
    Enquire to order
  </GlassButton>
)

const mount = (id: string, node: ReactNode) => {
  const el = document.getElementById(id)
  if (el) createRoot(el).render(node)
}
mount('r-tabs', <Tabs />)
mount('r-arrows', <Arrows />)
mount('r-cart', <Cart />)
mount('r-back', <Back />)
mount('r-ent', <Ent />)
mount('r-frame', <Frame />)
mount('r-add', <Add />)
mount('r-dx', <Close />)
mount('r-co', <Checkout />)
