const MainSection =()=>{
    return(
        <main className="main-container">
            <div className="main-content">
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>
                    YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
                    SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR
                    SHOES.
                </p>
                <div className="main-btn">
                    <button>Shop now</button>
                    <button className="secondary-btn">Category</button>
                </div>
                <div className= "main-shopping">
                    <p>Also Available On</p>
                    <div className="brand-icons">
                        <img src="/images/amazon.png" alt="amazon-logo"/>
                        <img src="/images/flipkart.png" alt="flipkart-logo"/>
                    </div>
                </div>
            </div>
            
            <div className="main-Image">
                <img src="/images/hero-image.png" alt="hero-image"/>
            </div>
        </main>
    )
}
export default MainSection;