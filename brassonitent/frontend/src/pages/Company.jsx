import React from 'react'
import '../styles/Company.css'

function Company() {
  return (
    <div className="company">
      <section className="page-header">
        <div className="container">
          <h1>회사소개</h1>
          <p>BRASSONIT ENT를 소개합니다</p>
        </div>
      </section>

      <section className="company-intro">
        <div className="container">
          <div className="intro-content">
            <h2>브라소닛이엔티</h2>
            <p className="intro-text">
              브라소닛이엔티는 방송, 이벤트, 광고 등 다양한 분야에서<br />
              최고의 인재를 섭외하는 전문 에이전시입니다.
            </p>
            <p className="intro-text">
              오랜 경험과 노하우를 바탕으로 클라이언트의 니즈에 맞는<br />
              최적의 섭외 솔루션을 제공하고 있습니다.
            </p>
          </div>
        </div>
      </section>

      <section className="company-vision">
        <div className="container">
          <h2 className="section-title">비전</h2>
          <div className="vision-grid">
            <div className="vision-card">
              <h3>전문성</h3>
              <p>
                업계 최고 수준의 전문성을 바탕으로<br />
                최상의 섭외 서비스를 제공합니다
              </p>
            </div>
            <div className="vision-card">
              <h3>혁신</h3>
              <p>
                끊임없는 혁신을 통해<br />
                새로운 가치를 창출합니다
              </p>
            </div>
            <div className="vision-card">
              <h3>신뢰</h3>
              <p>
                투명하고 정직한 소통으로<br />
                고객의 신뢰를 얻습니다
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="company-values">
        <div className="container">
          <h2 className="section-title">핵심 가치</h2>
          <div className="values-list">
            <div className="value-item">
              <div className="value-number">01</div>
              <div className="value-content">
                <h3>고객 중심</h3>
                <p>고객의 만족을 최우선으로 생각하며, 최선의 결과를 만들어냅니다</p>
              </div>
            </div>
            <div className="value-item">
              <div className="value-number">02</div>
              <div className="value-content">
                <h3>전문성</h3>
                <p>각 분야의 전문가들과 협력하여 최고 수준의 서비스를 제공합니다</p>
              </div>
            </div>
            <div className="value-item">
              <div className="value-number">03</div>
              <div className="value-content">
                <h3>신속한 대응</h3>
                <p>빠르고 정확한 커뮤니케이션으로 효율적인 업무 진행을 보장합니다</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Company
