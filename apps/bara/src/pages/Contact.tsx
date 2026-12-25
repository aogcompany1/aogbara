import { NavLink } from 'react-router-dom'

export default function Contact() {
  return (
    <div className="b-page">
      <h1 className="sr-only">Contact</h1>
      <div className="b-page__head">
        <p className="b-label">Contact</p>
      </div>
      <div className="b-contact-grid">
        <article>
          <span>Email</span>
          <p><a href="mailto:ops@aogcompany.co.kr">ops@aogcompany.co.kr</a></p>
        </article>
        <article>
          <span>Phone</span>
          <p><a href="tel:010-3223-3632">010-3223-3632</a></p>
        </article>
        <article>
          <span>Studio</span>
          <p>서울시 마포구 홍익로 3-11 지층</p>
        </article>
      </div>
      <div className="b-contact-cta">
        <p>공연·행사 섭외는 문의 양식으로 남겨 주시면 빠르게 답드려요.</p>
        <NavLink to="/inquiry" className="b-yt-banner__btn">행사 문의하기 →</NavLink>
      </div>
    </div>
  )
}
