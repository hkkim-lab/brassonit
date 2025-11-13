import React from 'react'
import '../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>BRASSONIT ENT</h3>
            <p>브라소닛이엔티</p>
          </div>
          <div className="footer-section">
            <h4>연락처</h4>
            <p>이메일: info@brassonit.com</p>
            <p>전화: 02-XXXX-XXXX</p>
          </div>
          <div className="footer-section">
            <h4>주소</h4>
            <p>서울특별시 강남구</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 BRASSONIT ENT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
