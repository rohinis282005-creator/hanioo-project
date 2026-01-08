import React from 'react'
import globe from "../images/group.svg"
import logo from"../images/image2.svg"
import frame from"../images/Frame 7.svg"
import hanioo from"../images/Hanioo.svg"
import girl from"../images/card1.svg"
import sign from"../images/card1 sign.svg"
import connect from"../images/card2connect .svg"
import communicate from"../images/card3communicate.svg"
import user from "../images/user.svg"
import phone from"../images/iPhone 16.svg"
import blog1 from"../images/blog1.svg"
import blog2 from"../images/blog2.svg"
import blog3 from"../images/blog3.svg"
import rocket from"../images/Rocket (2) 1.svg"
import bar from"../images/bar.svg"
import backgroundimage from"../images/backgroundimage.svg"
import phone1 from"../images/phone1.png"
import phone2 from"../images/phone2.png"
import phone3 from"../images/phone3.png"



import "./home.css";
export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container1">
      <div className="content">
        <br />
        <h1>
            Connecting People Through <br/>
            the <span>Power of Language</span>
        </h1>

        <p>
            Hanioo is a smart app that bridges the gap between interpreters and customers.Find experts for any language</p>
            <p> and start helping others communicate globally.
        </p>
<br/>
        <p className="launch-text">LAUNCHING SOON ON</p>
        <h1>
          <div className="logo">
          <img src={logo} alt=""  />
          </div>
        </h1>
        <div className="frame">
          <img src={frame} alt=""width={242} />
        </div>
        </div>
        <div className="hanioo">
        <img src={hanioo} alt="" width={1000} />
        </div>
          <div className="img">
          <img src={globe} alt=""width={331.82}/>
          </div>
          <div className="text">
            <p>About Hanioo</p>
          </div>
          <div className="text1">
          <p>Hanioo is built with one goal to make language no longer a barrier. Our platform connects customers</p>
            <p>with professional interpreters in just a few clicks, making global conversations effortless.</p>
        <br/>
         <p>  At Hanioo, we believe every conversation deserves understanding, no matter the language.</p>
         </div>
          <h1 className="corevalue">Our Core Values</h1>
          <div className="corepara">
          <num className="coreno">1</num> 
          <h3>Global Reach</h3>
          <p>We connect users across borders through trusted language experts.</p>
          <hr/>
          <br/>
          <num className="coreno">2</num> 
          <h3>Smart Matching</h3>
          <p>Our system helps customers find the right interpreter based on skills and expertise.</p>
          <hr/>
          <br/>
          <num className="coreno">3</num> 
          <h3>Empowering Linguists</h3>
          <p>Anyone who knows multiple languages can become an interpreter and grow their career.</p>
          </div>
          <div className="img1">
        <img src={girl} alt=""width={400} height={520}/>
      </div>
       <div className="how">
        <h1>How It Works</h1>
        <p>Get started in three simple steps</p>
       </div>
       <div className="card-container">

  
       <div className="card1">
       <span className="step">Step: 1</span>
       <h3>Sign Up</h3>
       <p>Create your account as customer or interpreter.</p>
       <img src={sign} alt="" width={320}/>
       </div>

  
      <div className="card2">
      <span className="step">Step: 2</span>
      <h3>Connect</h3>
      <p>Find or offer interpretation <br/>services instantly.</p>
      <img src={connect} alt="" width={320}/>
      </div>

  
      <div className="card3">
      <span className="step">Step: 3</span>
      <h3>Communicate</h3>
      <p>Enjoy seamless multilingual<br/> interaction.</p>
      <img src={communicate} alt="" width={260}/>
      </div>

</div>

     <section className="features-title">
     <h1 className='feature'>Powerful features</h1>
     <p className='feature'>Everything you need to make Hanioo your go-to platform for seamless interpretation services</p>
     </section>
  <section className="features-section">
  <div className="features-grid">

    <div className="feature-card">
      <div className="icon"><i class="fa-solid fa-magnifying-glass"></i></div>
      <h3>Real-Time Interpreter Match</h3>
      <p>Find expert interpreters instantly based on your language needs.</p>
      <ul>
        <li>AI-powered matching algorithm</li>
        <li>Filter by language & expertise</li>
        <li>Instant booking confirmation</li>
      </ul>
    </div>


    <div className="feature-card">
      <div className="icon"><i class="fa-solid fa-headphones"></i></div>
      <h3>24/7 Support</h3>
      <p>Get help whenever you need it, day or night.</p>
      <ul>
        <li>In-app chat or email support</li>
        <li>Multilingual customer service</li>
        <li>Fast issue resolution</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="icon"><i class="fa-solid fa-lock"></i></div>
      <h3>Secure Login & Profiles</h3>
      <p>Protect your data with verified profiles and encryption.</p>
      <ul>
        <li>End-to-end encryption</li>
        <li>Verified interpreters</li>
        <li>Secure payments</li>
      </ul>
    </div>

  
    <div className="feature-card">
      <div className="icon"><i class="fa-solid fa-globe"></i></div>
      <h3>Online & Offline Interpretation</h3>
      <p>Choose real-time or in-person interpretation services.</p>
      <ul>
        <li>Video & audio interpretation</li>
        <li>Offline booking options</li>
        <li>Certified experts</li>
      </ul>
    </div>

 
    <div className="feature-card">
      <div className="icon"><i class="fa-solid fa-video"></i></div>
      <h3>Live Demo Before Booking</h3>
      <p>Connect with an interpreter before you decide.</p>
      <ul>
        <li>In-app demo calls</li>
        <li>Choose confidently</li>
        <li>Secure connection</li>
      </ul>
    </div>

    <div className="feature-card">
      <div className="icon"><i class="fa-solid fa-user-plus"></i></div>
      <h3>Easy Enrollment</h3>
      <p>Simple onboarding to start offering services.</p>
      <ul>
        <li>Quick registration</li>
        <li>Profile verification</li>
        <li>Instant booking access</li>
      </ul>
    </div>

  </div>
</section> 
<section className="haniooapp">
  <div className="haniooapp-container">
    <div className="haniooapp-title">
       <h1>
            Hanioo App 
            Launching Soon <span><img src={rocket} alt="" width={80}/></span>
          </h1>
          <p className="haniooapp-content">
            Your language, your connection, all in one powerful app.
            Join thousands of early users and be part of the communication revolution.
          </p>
          <p><button className="join-btn">JOIN WISHLIST</button></p>
          <div className="haniooapp-trusted">
            <div className="images">
              <img src={user} alt=""/>
            </div>
              <p>
              Trusted by 1000+<br/>
              Users in beta
            </p>
          </div>
    </div>
    <div className="phone-image">
      <img src={phone} className="phone" alt=""/>

    </div>

  </div>

</section>
<section className="blog">
  <div className="blog-contanier">
     <span className="blog-badge">Latest from Our Blog</span>
      <h2 className="blog-title">Insights & Updates</h2>
      <p className="blog-subtitle">
          Stay informed with our latest articles on interpretation services and language technology
        </p>
        <div className="blog-grid">
          <div className="blog-card">
             <img src={blog1} alt="blog" />
             <h3>Integer Maecenas Eget<br/>
               Viverra</h3>
              <div className="blog-meta">
              <span>Hanioo</span>
              <span>•June 28, 2018</span>
              <span> 1K shares</span>
            </div>
              <p>
              In today's fast-paced global world, communication is no longer limited by borders but language differences can still<br/>
               slow down...
            </p>
             <a href="/">Read More</a>
          </div>
           <div className="blog-card">
            <img src={blog2} alt="blog" />
            <h3>Integer Maecenas Eget<br/>
              Viverra</h3>

            <div className="blog-meta">
              <span>Hanioo</span>
              <span>• June 28, 2018</span>
              <span>• 1K shares</span>
            </div>

            <p>
              In today's fast-paced global world, communication is no longer limited by borders but language differences can still<br/>
              slow down...
            </p>

            <a href="/">Read More</a>
          </div>
           <div className="blog-card">
            <img src={blog3} alt="blog" />
            <h3>Integer Maecenas Eget<br/>
               Viverra</h3>

            <div className="blog-meta">
              <span>Hanioo</span>
              <span>• June 28, 2018</span>
              <span>• 1K shares</span>
            </div>

            <p>
              In today's fast-paced global world, communication is no longer limited by borders but language differences can still <br/>
              slow down...
            </p>

            <a href="/">Read More</a>
          </div>

        </div>


  </div>
</section>
<section className="admin-section">
<div className="admin-container">
  <div className="admin-header">
     <h1>Smart Admin Dashboard</h1>
          <p>
            A centralized system to manage interpreters, users, and platform activity.
          </p>
  </div>
  <div className="admin-grid">
    <div className="admin-features left">
      <div className="feature">
        <span className="number">01</span>
              <h4>User Management</h4>
              <p>
                Control and verify <br/>
                interpreters, customers, and <br/>
                platform members.
              </p>

      </div>
      <div className="feature">
         <span className="number">03</span>
              <h4>Performance Analytics</h4>
              <p>
                Track live data, session metrics,<br/>
                and platform performance.
              </p>
      </div>
    </div>
    
      <img src={bar} alt="" width={520} />

    
    <div className="admin-features right">
      <div className="feature">
        <span className="number">02</span>
              <h4>Interpreter Approvals</h4>
              <p>
                Review applications, <br/>
                certifications, and onboard <br/>
                new interpreters.<br/>
              </p>
      </div>
      <div className="feature">
        <span className="number">04</span>
              <h4>Security Settings</h4>
              <p>
                Manage permissions, data privacy,<br/>
                 and system security protocols.
              </p>
      </div>
    </div>
  </div>
</div>
</section>
<section className="lp-root">
 <div
  style={{
    backgroundImage: `url(${backgroundimage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "300px",
  }}
>
  Content here
</div>

      
      <div className="lp-overlay"></div>

      <div className="lp-container">

        {/* LEFT CONTENT */}
        <div className="lp-content">
          <div className="lp-badge">
            <img src={rocket} alt="" /><br/><span>Launching Soon</span>
          </div>

          <h1 className="lp-title">
            Be the First to <br />
            <span>Experience Hanioo</span>
          </h1>

          <p className="lp-text">
            Join our wishlist and get early access when we launch on Android and iOS
          </p>

          <div className="lp-proof">
            <div className="lp-avatars">
              <img src={user} alt=""/>
            </div>
            
          </div>
        <p className='waiting'>  1000+ Peoples waiting</p>
        </div>

        {/* RIGHT FORM */}
        <div className="lp-card">
          <input className="lp-input" type="text" placeholder="Your Name" />
          <input className="lp-input" type="email" placeholder="Email Address" />
          <button className="lp-button">Join Wishlist</button>
          <p className="lp-note">
            No spam, only launch updates and exclusive access.
          </p>
        </div>

      </div>
    </section>
    <section className="proto-wrapper">
      <div className="proto-card">

        <h2 className="proto-title">
          Experience the Hanioo Prototype
        </h2>

        <p className="proto-desc">
          Get a first look at how Hanioo connects interpreters and customers in a
          seamless, user-friendly interface. Explore how bookings, demo calls,
          and profile management work all in one place.
        </p>

        <div className="proto-actions">
          <button className="proto-btn-outline">Try Live Demo</button>
          <button className="proto-btn-fill">View Full Prototype</button>
        </div>

        <div className="proto-mobiles">
          <img src={phone1} alt="App screen 1" />
          <img src={phone2} alt="App screen 2" />
          <img src={phone3} alt="App screen 3" />
        </div>

      </div>
    </section>
   
            
          
           
          
            
          
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
       
        </div>
         
    </section>
    </div>
    
  )
}
