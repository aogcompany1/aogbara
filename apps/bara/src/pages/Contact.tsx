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
          <p><a href="tel:02-6951-3636">02-6951-3636</a></p>
          <p><a href="tel:010-3223-3632">010-3223-3632</a></p>
        </article>
        <article>
          <span>Studio</span>
          <p>서울시 마포구 합정로 00길 18</p>
        </article>
      </div>
    </div>
  )
}
