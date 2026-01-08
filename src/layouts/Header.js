import React from "react";
import "./Header.css";
import globe from"../images/group.svg"
export default function Header() {
  return (
    
    <div>
        <header>
			<ul>
				<li><a href="#" alt="registerbutton"> <i class="fa-solid fa-envelope"></i> sales@hanioo.com </a></li>
				<li><a href="#" alt="logonbutton"><i class="fa-solid fa-phone"></i> +91 72000 56777 </a></li>
			</ul>
			
			<h5>
			<i class="fa-solid fa-location-dot"></i> Chennai,TamilNadu,600001
			<a href="mailto:engsahaly@gmail.com?subject=Hello!"></a>
			</h5>

		</header>
		
		
		<nav>
			
			<ul>
				<li><a href="#" alt="homepage">home</a></li>	
				<li><a href="#" alt="homepage">About us</a></li>	
				<li><a href="#" alt="homepage">Features</a></li>	
				<li><a href="#" alt="homepage">How it works</a></li>	
				<li><a href="#" alt="homepage">Blogs</a></li>	

				<button className="contact">Join wishlist</button>
				<button>contact</button>
			
			</ul>
			
			<h1>
	
			 <img src={globe} alt="" width={20} />Hanioo <span class="normalclass">  </span>
			</h1>
		</nav>
		
      
    </div>
            
        
    

		
    
  );
}
