import React from 'react'
import '../styles/CastingAgency.css'

function CastingAgency() {
  const services = [
    {
      category: '방송 섭외',
      icon: '🎬',
      description: 'TV 프로그램, 웹 예능, 다큐멘터리 등',
      details: [
        '예능 프로그램 출연자 섭외',
        '드라마 및 영화 캐스팅',
        '웹 콘텐츠 제작 섭외',
        '라이브 방송 진행자 섭외'
      ]
    },
    {
      category: '이벤트 섭외',
      icon: '🎤',
      description: '기업 행사, 공연, 축제, 시상식 등',
      details: [
        '기업 행사 MC 섭외',
        '공연 및 콘서트 출연진 섭외',
        '축제 및 페스티벌 진행',
        '시상식 및 세미나 사회자 섭외'
      ]
    },
    {
      category: '광고 섭외',
      icon: '📺',
      description: 'CF, 바이럴 영상, 브랜드 홍보 등',
      details: [
        'TV CF 모델 섭외',
        '온라인 광고 콘텐츠 제작',
        '바이럴 마케팅 인플루언서 섭외',
        '브랜드 앰버서더 매칭'
      ]
    },
    {
      category: '맞춤 섭외',
      icon: '✨',
      description: '클라이언트 맞춤형 인재 섭외',
      details: [
        '특정 분야 전문가 섭외',
        '해외 아티스트 섭외',
        '스포츠 선수 섭외',
        '기타 맞춤형 요청 대응'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: '상담 및 요청',
      description: '클라이언트의 요구사항을 상세히 파악합니다'
    },
    {
      step: '02',
      title: '인재 선별',
      description: '최적의 인재를 선별하고 제안합니다'
    },
    {
      step: '03',
      title: '조율 및 계약',
      description: '일정과 조건을 조율하고 계약을 진행합니다'
    },
    {
      step: '04',
      title: '진행 및 관리',
      description: '프로젝트 진행 전반을 관리하고 지원합니다'
    }
  ]

  return (
    <div className="casting-agency">
      <section className="page-header">
        <div className="container">
          <h1>섭외대행</h1>
          <p>전문적이고 신뢰할 수 있는 섭외 서비스</p>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2 className="section-title">섭외 분야</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-detail-card">
                <div className="service-header">
                  <div className="service-icon-large">{service.icon}</div>
                  <h3>{service.category}</h3>
                  <p className="service-desc">{service.description}</p>
                </div>
                <ul className="service-details">
                  {service.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <h2 className="section-title">진행 프로세스</h2>
          <div className="process-grid">
            {process.map((item, index) => (
              <div key={index} className="process-card">
                <div className="process-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>섭외가 필요하신가요?</h2>
            <p>전문가와 상담하고 최적의 솔루션을 찾아보세요</p>
            <a href="/contact" className="cta-button">문의하기</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CastingAgency
