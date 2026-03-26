import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import HeroBanner from '../components/HeroBanner'
import FilterBar from '../components/FilterBar'
import TierSection from '../components/TierSection'
import ChapterCard from '../components/ChapterCard'
import ChapterModal from '../components/ChapterModal'
import { TIERS, REVIEWS } from '../data/chapters'
import styles from './GrammarMap.module.css'

const HERO_STATS = [
  { num: '16', label: '核心章節' },
  { num: '5',  label: '學習層次' },
  { num: '5',  label: '複習關卡' },
  { num: '100%', label: '學測涵蓋' },
]

const LEGEND = [
  { color: '#996500', label: '第一層・句子骨架' },
  { color: '#0d7a5f', label: '第二層・動詞延伸' },
  { color: '#1a5fb4', label: '第三層・子句系統' },
  { color: '#6b2fa0', label: '第四層・準動詞' },
  { color: '#b52634', label: '第五層・修辭精修' },
  { color: '#1265a8', label: '複習關卡' },
]

export default function GrammarMap() {
  const navigate = useNavigate()
  const location = useLocation()
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)

  // 關掉瀏覽器自動 scroll restoration，由我們自己控制
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const scrollTo = params.get('scrollTo')
    if (!scrollTo) {
      window.scrollTo(0, 0)
      return
    }
    // 先立即跳到頂部，避免 restoration 殘留位置干擾
    window.scrollTo(0, 0)
    const timer = setTimeout(() => {
      const el = document.getElementById(`ch-${scrollTo}`)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 150)
    return () => clearTimeout(timer)
  }, [location.search])

  const handleCardClick = (chapter) => {
    if (String(chapter.id).startsWith('r')) {
      navigate(`/ch/${chapter.id}/quiz`)
      return
    }
    setSelected(chapter)
  }

  const filtered = useMemo(() => {
    if (filter === 'review') return null
    if (filter === 'all') return TIERS
    return TIERS.map(t => ({ ...t, chapters: t.chapters.filter(c => c.diff === filter) })).filter(t => t.chapters.length > 0)
  }, [filter])

  return (
    <main>
      <HeroBanner title="英文文法學習地圖" subtitle="16 章系統・五層架構・從句子骨架到修辭精修・全面涵蓋學測文法核心" />
      <div className={styles.statsBar}>
        {HERO_STATS.map((s, i) => (
          <div key={i} className={styles.statItem}>
            <span className={styles.statNum}>{s.num}</span>
            <span className={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>
      <div className={styles.content}>
        <FilterBar active={filter} onChange={setFilter} />
        {filter === 'all' && (
          <div className={styles.legend}>
            {LEGEND.map(l => (
              <div key={l.color} className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: l.color }} />{l.label}
              </div>
            ))}
          </div>
        )}
        {filter === 'review' && (
          <section>
            <div className={styles.reviewHeader}>
              <span className={styles.reviewBadge}>REVIEW</span>
              <h2 className={styles.reviewLabel}>複習關卡</h2>
              <div className={styles.reviewRule} />
              <span className={styles.reviewCount}>5 關</span>
            </div>
            <div className={styles.grid}>
              {REVIEWS.map((rv, i) => (
                <div key={rv.id} id={`ch-${rv.id}`} className={styles.cardWrap} style={{ animationDelay: `${i * 55}ms` }}>
                  <ChapterCard chapter={rv} onClick={handleCardClick} />
                </div>
              ))}
            </div>
          </section>
        )}
        {filtered && filtered.map((tier, ti) => (
          <TierSection key={tier.key} tier={tier} chapters={tier.chapters} reviewCard={filter === 'all' ? REVIEWS[ti] : null} onCardClick={handleCardClick} />
        ))}
      </div>
      {selected && <ChapterModal chapter={selected} onClose={() => setSelected(null)} />}
    </main>
  )
}
