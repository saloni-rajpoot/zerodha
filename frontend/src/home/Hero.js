import React from 'react'

function Hero() {
    return ( 
         <div className="container p-3 p-md-5 mb-5">
      <div className="row text-center">
        <img
          src="/images/homeHero.png"
          alt="Hero Image"
          className="mb-4 mb-md-5 img-fluid"
        />
        <h1 className="mt-3 mt-md-5">Invest in everything</h1>
        <p>
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
        </p>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "min(220px, 100%)", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
     );
}

export default Hero;