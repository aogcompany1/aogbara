/* ═══════════════════════════════════════
   행사 문의 보내기 (한 곳에서만 바꾸면 됨)
   지금은 메일 앱을 열어 ops@ 로 보내는 방식.
   나중에 "버튼 한 번에 바로 접수"로 바꿀 때는
   sendInquiry 안쪽만 바꾸면 화면은 그대로 둘 수 있어요.
   ═══════════════════════════════════════ */

export const INQUIRY_EMAIL = 'ops@aogcompany.co.kr'
export const INQUIRY_PHONE = '010-3223-3632'

export const SHOW_TYPES = [
  '극장·상설 공연',
  '문예회관 기획 공연',
  '셀럽 합동 쇼케이스',
  '행사·축하 공연',
  '기업 행사',
  '학교·단체 관람',
  '기타',
] as const

export interface InquiryData {
  types: string[]
  etc: string
  date: string
  place: string
  audience: string
  name: string
  phone: string
  memo: string
}

export interface SendResult {
  ok: boolean
  message: string
}

function buildBody(d: InquiryData) {
  const types = d.types.map((t) => (t === '기타' && d.etc.trim() ? `기타(${d.etc.trim()})` : t))
  return [
    `원하는 공연: ${types.join(', ') || '-'}`,
    `행사 날짜: ${d.date || '-'}`,
    `장소: ${d.place.trim() || '-'}`,
    `예상 관객 수: ${d.audience || '-'}`,
    `담당자·단체: ${d.name.trim() || '-'}`,
    `연락받을 번호: ${d.phone.trim()}`,
    '',
    `하고 싶은 말:`,
    d.memo.trim() || '-',
  ].join('\n')
}

export async function sendInquiry(d: InquiryData): Promise<SendResult> {
  const subject = `[바라 홈페이지 행사 문의] ${d.types[0] || '공연 문의'}`
  const href =
    `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(buildBody(d))}`
  window.location.href = href
  return {
    ok: true,
    message: `메일 앱이 열리면 보내기를 눌러 주세요. 바로 이야기 나누고 싶으시면 ${INQUIRY_PHONE}로 연락 주세요.`,
  }
}
