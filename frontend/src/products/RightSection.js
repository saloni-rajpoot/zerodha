import React from "react";

function RightSection({ imageURL, productName, productDesription, learnMore }) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-lg-6 p-3 p-md-5 mt-2 mt-lg-5">
          <h1>Console</h1>
          <p>
            The central dashboard for your Zerodha account. Gain insights into
            your trades and investments with in-depth reports and
            visualisations.
          </p>
          <div>
            <a href={learnMore}>Learn More</a>
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center mb-4 mb-lg-0">
          <img src="/images/console.png" className="img-fluid" alt="Console" />
        </div>
        <div className="col-12 col-lg-6 p-3 p-md-5 mt-2 mt-lg-5">
          <h1>Kite Connect API</h1>
          <p>
            Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase.
          </p>
          <div>
            <a href={learnMore}>Learn More</a>
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center">
          <img src="/images/kiteconnect.png" className="img-fluid" alt="Kite Connect API" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
