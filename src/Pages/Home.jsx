import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
    
        <section style={{minHeight:"100vh",overflowX:"hidden",height:"100%", backgroundImage:"url('https://www.orchidhotel.com/static/website/img/hotels/panchgani/homepage_slider/homepage_slider.webp')",backgroundSize:"cover",backgroundAttachment:"fixed"}}>
        <div className='row pt-5'>
        <div className='col-12 col-md-4'></div>
        <div className='col-12 col-md-4 border py-5 rounded my-5 text-center'>
            <h4 style={{color:"white",fontSize:"40px",fontWeight:"bold"}}>Experience Luxury, Comfort, and Class at Skyline Hotel.</h4>
            
            <Link to={"/roombooking"}>
            <button className='btn btn-primary' style={{ padding: "15px 30px", fontSize: "25px" }}>Book Your Room</button>
            </Link>
        </div>
        <div className='col-12 col-md-4'></div>
        </div>
    </section>
    </>
  )
}

export default Home