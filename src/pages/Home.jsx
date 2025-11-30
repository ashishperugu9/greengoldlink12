import React from "react";
export default function Home() {
  return (
    <div>
      <div className="hero-section">
        <div className="hero-text">
          <h1>GreenGold Link - Global Market</h1>
          <p>
            Empowering rural farmers to transform their produce into high-value goods and reach customers worldwide.<br />
            <b>Farmers</b>: List products, manage inventory, and interact with buyers.<br />
      
          
            <b>Buyers</b>: Explore authentic rural goods and order securely.<br />
            <b>Admins</b>: Oversee transactions and resolve disputes.
          </p>
          <div className="action-links">
            <a href="/register">Join as Farmer/Seller</a>
            <a href="/marketplace">Start Shopping</a>
          </div>
        </div>
        <img src="https://media.licdn.com/dms/image/v2/D5612AQFeK7ZborjteQ/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1727894488510?e=2147483647&v=beta&t=4Ub-dUOI9gw9oyqyf4ACGT7z8yU1CdhObQdophCNRj0" alt="Farm landscape" />
      </div>
    </div>
  );
}
