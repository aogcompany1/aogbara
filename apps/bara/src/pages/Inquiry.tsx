import { useState, type FormEvent } from 'react'
import {
  INQUIRY_EMAIL,
  INQUIRY_PHONE,
  SHOW_TYPES,
  sendInquiry,
  type InquiryData,
} from '../lib/inquiry'


const empty: InquiryData = {
  types: [],
  etc: '',
  date: '',
  place: '',
  audience: '',
  name: '',
  phone: '',
  memo: '',
}

export default function Inquiry() {
  const [form, setForm] = useState<InquiryData>(empty)
  const [note, setNote] = useState('')
  const [sending, setSending] = useState(false)

  const set = <K extends keyof InquiryData>(key: K, value: InquiryData[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const toggleType = (t: string) =>
    set('types', form.types.includes(t) ? form.types.filter((x) => x !== t) : [...form.types, t])

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!form.phone.trim()) {
      setNote('연락받을 번호를 적어 주세요.')
      document.getElementById('iq-phone')?.focus()
      return
    }
    setSending(true)
    const res = await sendInquiry(form)
    setSending(false)
    setNote(res.message)
  }

  return (
    <div className="b-page b-inquiry">
      <h1 className="sr-only">행사 문의</h1>
      <div className="b-page__head">
        <p className="b-label">Inquiry</p>
        <h2 className="b-inquiry__title">어떤 무대를<br />준비하고 계신가요?</h2>
        <p className="b-inquiry__lead">
          날짜와 장소만 알려 주셔도 행사에 맞는 공연 구성을 제안해 드려요.
        </p>
      </div>

      <div className="b-inquiry__grid">
        <aside className="b-inquiry__ways">
          <div>
            <span>Phone</span>
            <p><a href={`tel:${INQUIRY_PHONE}`}>{INQUIRY_PHONE}</a></p>
          </div>
          <div>
            <span>Email</span>
            <p><a href={`mailto:${INQUIRY_EMAIL}`}>{INQUIRY_EMAIL}</a></p>
          </div>
          <div>
            <span>KakaoTalk</span>
            <p>
              <a href="https://pf.kakao.com/_zxozxfn/chat" target="_blank" rel="noopener noreferrer">
                톡으로 문의하기 →
              </a>
            </p>
          </div>
        </aside>

        <form className="b-inquiry__form" onSubmit={onSubmit} noValidate>
          <fieldset className="b-iq-field">
            <legend>원하는 공연 <small>여러 개 고를 수 있어요</small></legend>
            <div className="b-iq-chips">
              {SHOW_TYPES.map((t) => (
                <label key={t} className="b-iq-chip">
                  <input
                    type="checkbox"
                    checked={form.types.includes(t)}
                    onChange={() => toggleType(t)}
                  />
                  <span>{t}</span>
                </label>
              ))}
            </div>
            {form.types.includes('기타') && (
              <input
                id="iq-etc"
                type="text"
                className="b-iq-input"
                placeholder="어떤 공연인지 적어 주세요"
                aria-label="기타 공연 내용"
                value={form.etc}
                onChange={(e) => set('etc', e.target.value)}
              />
            )}
          </fieldset>

          <div className="b-iq-row">
            <label className="b-iq-field" htmlFor="iq-date">
              행사 날짜
              <input id="iq-date" type="date" className="b-iq-input"
                value={form.date} onChange={(e) => set('date', e.target.value)} />
            </label>
            <label className="b-iq-field" htmlFor="iq-audience">
              예상 관객 수
              <input id="iq-audience" type="number" min="1" inputMode="numeric" className="b-iq-input"
                placeholder="예: 300" value={form.audience} onChange={(e) => set('audience', e.target.value)} />
            </label>
          </div>

          <label className="b-iq-field" htmlFor="iq-place">
            장소
            <input id="iq-place" type="text" className="b-iq-input" placeholder="예: 서울 마포구 ○○홀, 야외 무대"
              value={form.place} onChange={(e) => set('place', e.target.value)} />
          </label>

          <div className="b-iq-row">
            <label className="b-iq-field" htmlFor="iq-name">
              담당자·단체 이름
              <input id="iq-name" type="text" className="b-iq-input" autoComplete="organization"
                value={form.name} onChange={(e) => set('name', e.target.value)} />
            </label>
            <label className="b-iq-field" htmlFor="iq-phone">
              연락받을 번호 <em>필수</em>
              <input id="iq-phone" type="tel" inputMode="tel" className="b-iq-input" placeholder="010-"
                autoComplete="tel" required value={form.phone} onChange={(e) => set('phone', e.target.value)} />
            </label>
          </div>

          <label className="b-iq-field" htmlFor="iq-memo">
            하고 싶은 말
            <textarea id="iq-memo" rows={4} className="b-iq-input"
              placeholder="행사 분위기, 원하는 공연 길이, 예산 등 편하게 적어 주세요"
              value={form.memo} onChange={(e) => set('memo', e.target.value)} />
          </label>

          <button className="b-iq-submit" type="submit" disabled={sending}>
            행사 문의 보내기
          </button>
          <p className="b-iq-note" aria-live="polite">{note}</p>
        </form>
      </div>
    </div>
  )
}
