import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDesription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-lg-6 text-center mb-3 mb-lg-0">
          <img src="/images/kite.png" className="img-fluid" alt="Kite" />
        </div>
        <div className="col-12 col-lg-6 p-3 p-md-5 mt-2 mt-lg-5 mb-4 mb-lg-0">
          <h1>Kite</h1>
          <p>
            Our ultra-fast flagship trading platform with streaming market data,
            advanced charts, an elegant UI, and more. Enjoy the Kite experience
            seamlessly on your Android and iOS devices.
          </p>
          <div className="d-flex flex-wrap gap-3 gap-sm-5">
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore}>
              Learn More
            </a>
          </div>
          <div className="mt-3 d-flex flex-wrap gap-3 gap-sm-4 align-items-center">
            <a href={googlePlay}>
              <img src="/images/googlePlayBadge.svg" alt="Google Play" />
            </a>
            <a href={appStore}>
              <img
                src="/images/appstoreBadge.svg"
                alt="App Store"
              />
            </a>
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center mb-3 mb-lg-0">
          <img src="/images/coin.png" className="img-fluid" alt="Coin" />
        </div>
        <div className="col-12 col-lg-6 p-3 p-md-5 mt-2 mt-lg-5 mb-4 mb-lg-0">
          <h1>Coin</h1>
          <p>
            Buy direct mutual funds online, commission-free, delivered directly
            to your Demat account. Enjoy the investment experience on your
            Android and iOS devices.
          </p>
          <div className="d-flex flex-wrap gap-3 gap-sm-5">
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore}>
              Learn More
            </a>
          </div>
          <div className="mt-3 d-flex flex-wrap gap-3 gap-sm-4 align-items-center">
            <a href={googlePlay}>
              <img src="/images/googlePlayBadge.svg" alt="Google Play" />
            </a>
            <a href={appStore}>
              <img
                src="/images/appstoreBadge.svg"
                alt="App Store"
              />
            </a>
          </div>
        </div>
        <div className="col-12 col-lg-6 text-center mb-3 mb-lg-0">
          <img src="/images/varsity.png" className="img-fluid" alt="Varsity mobile" />
        </div>
        <div className="col-12 col-lg-6 p-3 p-md-5 mt-2 mt-lg-5">
          <h1>Varsity mobile</h1>
          <p>
           An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go.
          </p>
          <div className="d-flex flex-wrap gap-3 gap-sm-5">
            <a href={tryDemo}>Try Demo</a>
            <a href={learnMore}>
              Learn More
            </a>
          </div>
          <div className="mt-3 d-flex flex-wrap gap-3 gap-sm-4 align-items-center">
            <a href={googlePlay}>
              <img src="/images/googlePlayBadge.svg" alt="Google Play" />
            </a>
            <a href={appStore}>
              <img
                src="/images/appstoreBadge.svg"
                alt="App Store"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
