document.getElementById("header").innerHTML = `

        <div class="bg-orange text-white text-center py-2">
            <i class="bi bi-megaphone"></i> 
            <strong>India's Largest Online Car Marketplace | 5000+ Cars Available</strong>
        </div>
        

        <nav class="navbar navbar-expand-lg navbar-dark bg-dark-custom">
            <div class="container">
       
                <a class="navbar-brand fw-bold fs-2" href="#">
                    <i class="bi bi-car-front text-orange"></i> 
                    CAR<span class="text-orange">VAN</span>
                </a>
                
               
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                

                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                     <li class="nav-item">
                            <a class="nav-link text-white" href="index.html">
                                 Home
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-white" href="about.html">
                                <i class="bi bi-info-circle"></i> About Us
                            </a>
                        </li>
                        
                        <li class="nav-item dropdown">
                            <a class="nav-link text-white dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                <i class="bi bi-building"></i> Brands
                            </a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="hyundai.html"><i class="bi bi-car-front"></i> Hyundai</a></li>
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> Tata</a></li>
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> Maruti Suzuki</a></li>
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> Mahindra</a></li>
                            </ul>
                        </li>
                        
                        <li class="nav-item dropdown">
                            <a class="nav-link text-white dropdown-toggle" href="#" data-bs-toggle="dropdown">
                                <i class="bi bi-list-ul"></i> Range of Cars
                            </a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> Small Cars</a></li>
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> Sedan</a></li>
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> VAN</a></li>
                                <li><a class="dropdown-item" href="#"><i class="bi bi-car-front"></i> JEEPS/SUVs</a></li>
                            </ul>
                        </li>
                        
                        <li class="nav-item">
                            <a class="nav-link text-white" href="#">
                                <i class="bi bi-arrow-repeat"></i> PreOwned Cars
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-white" href="#">
                                <i class="bi bi-telephone"></i> Contact Us
                            </a>
                        </li>
                    </ul>
                    
                    <button class="btn btn-orange ms-3">
                        <i class="bi bi-search"></i> Find Your Car
                    </button>
                </div>
            </div>
        </nav>
`