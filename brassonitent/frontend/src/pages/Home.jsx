import React from 'react'
import '../styles/Home.css'

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">BRASSONIT ENT</h1>
          <p className="hero-subtitle">전문 섭외대행 서비스</p>
          <p className="hero-description">
            방송, 이벤트, 광고 등 다양한 분야의<br />
            최고의 인재를 섭외해드립니다
          </p>
        </div>
      </section>

      <section className="services">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="service-grid">
            <div className="service-card">
              <div className="service-icon">🎬</div>
              <h3>방송 섭외</h3>
              <p>TV 프로그램, 웹 예능 등 다양한 방송 콘텐츠의 출연자 섭외</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎤</div>
              <h3>이벤트 섭외</h3>
              <p>기업 행사, 공연, 축제 등의 MC 및 공연자 섭외</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📺</div>
              <h3>광고 섭외</h3>
              <p>CF, 바이럴 영상, 홍보 콘텐츠의 모델 및 출연자 섭외</p>
            </div>
            <div className="service-card">
              <div className="service-icon">✨</div>
              <h3>맞춤 섭외</h3>
              <p>클라이언트의 니즈에 맞는 맞춤형 인재 섭외 서비스</p>
            </div>
          </div>
        </div>
      </section>

      <section className="why-us">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="feature-grid">
            <div className="feature-item">
              <h3>전문성</h3>
              <p>업계 최고의 전문가들이 최적의 인재를 선별합니다</p>
            </div>
            <div className="feature-item">
              <h3>신속성</h3>
              <p>빠른 대응과 효율적인 프로세스로 시간을 절약합니다</p>
            </div>
            <div className="feature-item">
              <h3>신뢰성</h3>
              <p>투명한 커뮤니케이션과 확실한 결과를 제공합니다</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
