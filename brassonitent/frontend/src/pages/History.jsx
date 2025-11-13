import React from 'react'
import '../styles/History.css'

function History() {
  const historyData = [
    {
      year: '2024',
      items: [
        { month: '10월', content: '주요 방송사 섭외 계약 체결' },
        { month: '07월', content: '대형 이벤트 섭외 진행' },
        { month: '03월', content: '광고 모델 섭외 부서 신설' },
      ]
    },
    {
      year: '2023',
      items: [
        { month: '12월', content: '업계 우수 에이전시 선정' },
        { month: '08월', content: '글로벌 엔터테인먼트 네트워크 구축' },
        { month: '04월', content: '주요 기업 마케팅 파트너십 체결' },
      ]
    },
    {
      year: '2022',
      items: [
        { month: '11월', content: 'K-콘텐츠 해외 진출 지원 사업 참여' },
        { month: '06월', content: '방송 프로그램 섭외 100건 달성' },
        { month: '01월', content: '법인 설립 및 사업 개시' },
      ]
    },
  ]

  return (
    <div className="history">
      <section className="page-header">
        <div className="container">
          <h1>회사이력</h1>
          <p>브라소닛이엔티의 성장 과정을 소개합니다</p>
        </div>
      </section>

      <section className="timeline-section">
        <div className="container">
          <div className="timeline">
            {historyData.map((yearData, index) => (
              <div key={index} className="timeline-year">
                <div className="year-label">
                  <h2>{yearData.year}</h2>
                </div>
                <div className="year-items">
                  {yearData.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <span className="timeline-month">{item.month}</span>
                        <p className="timeline-text">{item.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="achievements">
        <div className="container">
          <h2 className="section-title">주요 성과</h2>
          <div className="achievement-grid">
            <div className="achievement-card">
              <div className="achievement-number">200+</div>
              <p className="achievement-label">누적 섭외 건수</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-number">50+</div>
              <p className="achievement-label">협력 파트너사</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-number">100%</div>
              <p className="achievement-label">고객 만족도</p>
            </div>
            <div className="achievement-card">
              <div className="achievement-number">24/7</div>
              <p className="achievement-label">신속한 대응</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default History
