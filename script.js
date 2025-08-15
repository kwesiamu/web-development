class FarmExploreApp {
    constructor() {
      this.currentUser = null
      this.products = []
      this.orders = []
      this.messages = []
      this.reviews = []
      this.userTips = []
      this.savedTips = []
      this.currentCheckoutProduct = null
      this.checkoutQuantity = 1
  
      // Initialize with sample data
      this.initializeSampleData()
      this.initializeEventListeners()
      this.toastManager = new ToastManager()
      this.loadUserData()
    }
  
    initializeSampleData() {
      // Sample products for marketplace
      this.products = [
        {
          id: 1,
          name: "Organic Tomatoes",
          category: "vegetables",
          description: "Fresh, vine-ripened organic tomatoes. Perfect for salads, cooking, and canning.",
          price: 4.99,
          unit: "lb",
          quantity: 50,
          location: "Sacramento, CA",
          farmer: "Green Valley Farm",
          contact: "greenvalley@email.com",
          image: "fresh-organic-tomatoes.png",
          rating: 4.8,
          reviews: 24,
          organic: true,
          inSeason: true,
        },
        {
          id: 2,
          name: "Free-Range Eggs",
          category: "dairy",
          description: "Farm-fresh eggs from free-range chickens. Rich in nutrients and flavor.",
          price: 6.5,
          unit: "dozen",
          quantity: 30,
          location: "Austin, TX",
          farmer: "Sunrise Poultry",
          contact: "sunrise@email.com",
          image: "free-range-eggs.png",
          rating: 4.9,
          reviews: 18,
          organic: false,
          inSeason: true,
        },
        {
          id: 3,
          name: "Organic Apples",
          category: "fruits",
          description: "Crisp, sweet organic apples. Multiple varieties available including Gala and Honeycrisp.",
          price: 3.99,
          unit: "lb",
          quantity: 100,
          location: "Portland, OR",
          farmer: "Mountain View Orchards",
          contact: "mountainview@email.com",
          image: "organic-apples.png",
          rating: 4.7,
          reviews: 32,
          organic: true,
          inSeason: true,
        },
        {
          id: 4,
          name: "Fresh Basil",
          category: "herbs",
          description: "Aromatic fresh basil, perfect for cooking and making pesto.",
          price: 2.99,
          unit: "bunch",
          quantity: 25,
          location: "Miami, FL",
          farmer: "Herb Haven",
          contact: "herbhaven@email.com",
          image: "fresh-basil.png",
          rating: 4.6,
          reviews: 15,
          organic: true,
          inSeason: true,
        },
        {
          id: 5,
          name: "Grass-Fed Beef",
          category: "livestock",
          description: "Premium grass-fed beef from pasture-raised cattle. Available in various cuts.",
          price: 12.99,
          unit: "lb",
          quantity: 20,
          location: "Denver, CO",
          farmer: "Rocky Mountain Ranch",
          contact: "rockymountain@email.com",
          image: "grass-fed-beef.png",
          rating: 4.9,
          reviews: 28,
          organic: false,
          inSeason: true,
        },
        {
          id: 6,
          name: "Organic Wheat",
          category: "grains",
          description: "High-quality organic wheat flour, stone-ground for maximum nutrition.",
          price: 8.99,
          unit: "5lb bag",
          quantity: 15,
          location: "Kansas City, KS",
          farmer: "Prairie Gold Farm",
          contact: "prairiegold@email.com",
          image: "organic-wheat-flour.png",
          rating: 4.5,
          reviews: 12,
          organic: true,
          inSeason: true,
        },
      ]
  
      this.farmingTips = [
        {
          id: 1,
          title: "Soil Health Management",
          category: "soil",
          season: "all",
          difficulty: "beginner",
          content:
            "Healthy soil is the foundation of successful farming. Test your soil pH regularly (ideal range 6.0-7.0 for most crops). Add organic matter like compost to improve soil structure and fertility. Practice crop rotation to prevent nutrient depletion and reduce pest buildup.",
          tips: [
            "Test soil pH every 2-3 years",
            "Add 2-4 inches of compost annually",
            "Rotate crops to different families each season",
            "Use cover crops to prevent erosion",
          ],
          author: "Dr. Sarah Johnson, Soil Scientist",
        },
        {
          id: 2,
          title: "Water Conservation Techniques",
          category: "irrigation",
          season: "summer",
          difficulty: "intermediate",
          content:
            "Efficient water use is crucial for sustainable farming. Implement drip irrigation systems to reduce water waste by up to 50%. Mulch around plants to retain moisture and suppress weeds. Water early morning or late evening to minimize evaporation.",
          tips: [
            "Install drip irrigation for targeted watering",
            "Apply 2-3 inch layer of organic mulch",
            "Water between 6-8 AM or after 6 PM",
            "Collect rainwater for irrigation use",
          ],
          author: "Mike Rodriguez, Irrigation Specialist",
        },
        {
          id: 3,
          title: "Organic Pest Control",
          category: "pest-management",
          season: "spring",
          difficulty: "intermediate",
          content:
            "Control pests naturally without harmful chemicals. Encourage beneficial insects by planting diverse flowers. Use companion planting - marigolds repel aphids, basil deters flies and mosquitoes. Neem oil is effective against many soft-bodied insects.",
          tips: [
            "Plant marigolds, nasturtiums, and herbs as companion plants",
            "Release ladybugs and lacewings for aphid control",
            "Spray neem oil in early morning or evening",
            "Use row covers during vulnerable growth stages",
          ],
          author: "Lisa Chen, Organic Farming Expert",
        },
        {
          id: 4,
          title: "Seasonal Planting Guide",
          category: "planting",
          season: "spring",
          difficulty: "beginner",
          content:
            "Timing is everything in farming. Start cool-season crops (lettuce, peas, spinach) 2-4 weeks before last frost. Plant warm-season crops (tomatoes, peppers, squash) after soil temperature reaches 60°F. Use succession planting for continuous harvests.",
          tips: [
            "Check your local frost dates",
            "Start seeds indoors 6-8 weeks before transplanting",
            "Plant lettuce every 2 weeks for continuous harvest",
            "Use soil thermometer to check temperature",
          ],
          author: "Tom Wilson, Master Gardener",
        },
        {
          id: 5,
          title: "Composting Basics",
          category: "composting",
          season: "all",
          difficulty: "beginner",
          content:
            "Create nutrient-rich compost from farm and kitchen waste. Maintain a 3:1 ratio of brown materials (leaves, straw) to green materials (vegetable scraps, grass clippings). Turn pile every 2-3 weeks and keep moist like a wrung-out sponge.",
          tips: [
            "Layer brown and green materials alternately",
            "Chop materials into smaller pieces for faster decomposition",
            "Maintain moisture level of 40-60%",
            "Finished compost should smell earthy, not sour",
          ],
          author: "Emma Davis, Sustainability Coordinator",
        },
        {
          id: 6,
          title: "Greenhouse Management",
          category: "greenhouse",
          season: "winter",
          difficulty: "advanced",
          content:
            "Extend your growing season with proper greenhouse management. Maintain temperature between 65-75°F during day, 60-65°F at night. Ensure adequate ventilation to prevent fungal diseases. Monitor humidity levels and provide supplemental lighting if needed.",
          tips: [
            "Install automatic vent openers for temperature control",
            "Use thermal mass (water barrels) to moderate temperature",
            "Provide 14-16 hours of light for seedlings",
            "Clean greenhouse annually to maximize light transmission",
          ],
          author: "Robert Kim, Greenhouse Specialist",
        },
      ]
    }
  
    initializeEventListeners() {
      // Navigation
      document.addEventListener("click", (e) => {
        if (e.target.classList.contains("nav-link")) {
          e.preventDefault()
          const section = e.target.getAttribute("href").substring(1)
          this.showSection(section)
        }
      })
  
      // Product form submission
      const addProductForm = document.getElementById("addProductForm")
      if (addProductForm) {
        addProductForm.addEventListener("submit", (e) => {
          e.preventDefault()
          this.addProduct()
        })
      }
  
      // Search and filter
      const searchInput = document.getElementById("searchInput")
      if (searchInput) {
        searchInput.addEventListener(
          "input",
          this.debounce(() => this.filterProducts(), 300),
        )
      }
  
      // Mobile navigation toggle
      const navToggle = document.getElementById("navToggle")
      const navMenu = document.getElementById("navMenu")
      if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
          navMenu.classList.toggle("active")
        })
      }
    }
  
    showSection(sectionId) {
      // Hide all sections
      document.querySelectorAll(".section").forEach((section) => {
        section.classList.remove("active")
      })
  
      // Show target section
      const targetSection = document.getElementById(sectionId)
      if (targetSection) {
        targetSection.classList.add("active")
      }
  
      // Update navigation
      document.querySelectorAll(".nav-link").forEach((link) => {
        link.classList.remove("active")
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active")
        }
      })
  
      // Load section-specific content
      if (sectionId === "marketplace") {
        this.loadProducts()
      } else if (sectionId === "tips") {
        this.loadFarmTips()
        this.loadWeatherData()
      } else if (sectionId === "dashboard") {
        this.loadDashboard()
      } else if (sectionId === "checkout") {
        // Checkout content is already populated by showCheckout method
        console.log("Showing checkout section")
      } else if (sectionId === "order-complete") {
        // Order complete content is already populated by completeOrder method
        console.log("Showing order complete section")
      }
  
      // Close mobile menu
      const navMenu = document.getElementById("navMenu")
      if (navMenu) {
        navMenu.classList.remove("active")
      }
    }
  
    showTab(tabId) {
      // Hide all tab contents
      document.querySelectorAll(".tab-content").forEach((tab) => {
        tab.classList.remove("active")
      })
  
      // Show target tab
      const targetTab = document.getElementById(tabId)
      if (targetTab) {
        targetTab.classList.add("active")
      }
  
      // Update tab buttons
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.classList.remove("active")
      })
  
      event.target.classList.add("active")
    }
  
    loadProducts() {
      const productsGrid = document.getElementById("productsGrid")
      if (!productsGrid) return
  
      if (this.products.length === 0) {
        productsGrid.innerHTML = '<p class="no-products">No products available at the moment.</p>'
        return
      }
  
      productsGrid.innerHTML = this.products
        .map(
          (product) => `
        <div class="product-card" data-category="${product.category}" data-location="${product.location.toLowerCase()}">
          <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${product.organic ? '<span class="organic-badge">Organic</span>' : ""}
            ${product.inSeason ? '<span class="season-badge">In Season</span>' : ""}
          </div>
          <div class="product-info">
            <h3>${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-details">
              <span class="price">$${product.price}/${product.unit}</span>
              <span class="quantity">${product.quantity} available</span>
            </div>
            <div class="product-meta">
              <span class="farmer">🚜 ${product.farmer}</span>
              <span class="location">📍 ${product.location}</span>
            </div>
            <div class="product-rating">
              <span class="stars">${"★".repeat(Math.floor(product.rating))}${"☆".repeat(5 - Math.floor(product.rating))}</span>
              <span class="rating-text">${product.rating} (${product.reviews} reviews)</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-primary" onclick="app.orderProduct(${product.id})">Order Now</button>
              <button class="btn btn-outline" onclick="app.contactFarmer('${product.contact}')">Contact Farmer</button>
            </div>
          </div>
        </div>
      `,
        )
        .join("")
    }
  
    loadFarmTips() {
      const tipsGrid = document.getElementById("tipsGrid")
      if (!tipsGrid) return
  
      tipsGrid.innerHTML = `
        <div class="tips-filters">
          <select id="tipCategoryFilter" onchange="app.filterTips()">
            <option value="">All Categories</option>
            <option value="soil">Soil Management</option>
            <option value="irrigation">Irrigation</option>
            <option value="pest-management">Pest Control</option>
            <option value="planting">Planting</option>
            <option value="composting">Composting</option>
            <option value="greenhouse">Greenhouse</option>
          </select>
          <select id="tipSeasonFilter" onchange="app.filterTips()">
            <option value="">All Seasons</option>
            <option value="spring">Spring</option>
            <option value="summer">Summer</option>
            <option value="fall">Fall</option>
            <option value="winter">Winter</option>
            <option value="all">Year Round</option>
          </select>
          <select id="tipDifficultyFilter" onchange="app.filterTips()">
            <option value="">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
        <div class="tips-list">
          ${this.farmingTips
            .map(
              (tip) => `
            <div class="tip-card" data-category="${tip.category}" data-season="${tip.season}" data-difficulty="${tip.difficulty}">
              <div class="tip-header">
                <h3>${tip.title}</h3>
                <div class="tip-meta">
                  <span class="tip-category">${tip.category.replace("-", " ")}</span>
                  <span class="tip-season">${tip.season}</span>
                  <span class="tip-difficulty">${tip.difficulty}</span>
                </div>
              </div>
              <div class="tip-content">
                <p>${tip.content}</p>
                <ul class="tip-list">
                  ${tip.tips.map((tipItem) => `<li>${tipItem}</li>`).join("")}
                </ul>
                <div class="tip-author">
                  <small>By ${tip.author}</small>
                </div>
              </div>
              <div class="tip-actions">
                <button class="btn btn-outline btn-small" onclick="app.saveTip(${tip.id})">Save Tip</button>
                <button class="btn btn-outline btn-small" onclick="app.shareTip(${tip.id})">Share</button>
              </div>
            </div>
          `,
            )
            .join("")}
        </div>
      `
    }
  
    filterProducts() {
      const category = document.getElementById("categoryFilter")?.value || ""
      const search = document.getElementById("searchInput")?.value.toLowerCase() || ""
      const location = document.getElementById("locationFilter")?.value.toLowerCase() || ""
      const minPrice = Number.parseFloat(document.getElementById("minPrice")?.value) || 0
      const maxPrice = Number.parseFloat(document.getElementById("maxPrice")?.value) || Number.POSITIVE_INFINITY
  
      const productCards = document.querySelectorAll(".product-card")
  
      productCards.forEach((card) => {
        const cardCategory = card.dataset.category
        const cardLocation = card.dataset.location
        const cardText = card.textContent.toLowerCase()
        const priceElement = card.querySelector(".price")
        const cardPrice = priceElement ? Number.parseFloat(priceElement.textContent.replace(/[^0-9.]/g, "")) : 0
  
        const matchesCategory = !category || cardCategory === category
        const matchesSearch = !search || cardText.includes(search)
        const matchesLocation = !location || cardLocation.includes(location)
        const matchesPrice = cardPrice >= minPrice && cardPrice <= maxPrice
  
        if (matchesCategory && matchesSearch && matchesLocation && matchesPrice) {
          card.style.display = "block"
        } else {
          card.style.display = "none"
        }
      })
    }
  
    clearFilters() {
      document.getElementById("categoryFilter").value = ""
      document.getElementById("searchInput").value = ""
      document.getElementById("locationFilter").value = ""
      document.getElementById("minPrice").value = ""
      document.getElementById("maxPrice").value = ""
      this.filterProducts()
    }
  
    filterTips() {
      const category = document.getElementById("tipCategoryFilter")?.value || ""
      const season = document.getElementById("tipSeasonFilter")?.value || ""
      const difficulty = document.getElementById("tipDifficultyFilter")?.value || ""
  
      const tipCards = document.querySelectorAll(".tip-card")
  
      tipCards.forEach((card) => {
        const cardCategory = card.dataset.category
        const cardSeason = card.dataset.season
        const cardDifficulty = card.dataset.difficulty
  
        const matchesCategory = !category || cardCategory === category
        const matchesSeason = !season || cardSeason === season || cardSeason === "all"
        const matchesDifficulty = !difficulty || cardDifficulty === difficulty
  
        if (matchesCategory && matchesSeason && matchesDifficulty) {
          card.style.display = "block"
        } else {
          card.style.display = "none"
        }
      })
    }
  
    orderProduct(productId) {
      const product = this.products.find((p) => p.id === productId)
      if (!product) return
  
      if (!window.auth.getCurrentUser()) {
        this.toastManager.show("Please login to place an order", "warning")
        return
      }
  
      // Store product for checkout
      this.currentCheckoutProduct = product
      this.showCheckout(product)
    }
  
    showCheckout(product) {
      this.showSection("checkout")
  
      // Populate checkout summary
      const checkoutItems = document.getElementById("checkoutItems")
      const checkoutTotal = document.getElementById("checkoutTotal")
  
      if (checkoutItems && checkoutTotal) {
        checkoutItems.innerHTML = `
          <div class="checkout-item">
            <img src="${product.image}" alt="${product.name}">
            <div class="item-details">
              <h4>${product.name}</h4>
              <p>by ${product.farmer}</p>
              <p class="price">$${product.price}/${product.unit}</p>
              <div class="quantity-controls">
                <button type="button" onclick="app.updateCheckoutQuantity(-1)">-</button>
                <span id="checkoutQuantity">1</span>
                <button type="button" onclick="app.updateCheckoutQuantity(1)">+</button>
              </div>
            </div>
          </div>
        `
  
        this.checkoutQuantity = 1
        checkoutTotal.textContent = product.price.toFixed(2)
      }
    }
  
    updateCheckoutQuantity(change) {
      if (!this.currentCheckoutProduct) return
  
      this.checkoutQuantity = Math.max(1, this.checkoutQuantity + change)
  
      const quantitySpan = document.getElementById("checkoutQuantity")
      const totalSpan = document.getElementById("checkoutTotal")
  
      if (quantitySpan && totalSpan) {
        quantitySpan.textContent = this.checkoutQuantity
        const total = this.currentCheckoutProduct.price * this.checkoutQuantity
        totalSpan.textContent = total.toFixed(2)
      }
    }
  
    processCheckout(formData) {
      const quantity = document.getElementById("checkoutQuantity").textContent
      const product = this.currentCheckoutProduct
  
      if (!product || !quantity) {
        this.toastManager.show("Invalid order data", "error")
        return
      }
  
      const order = {
        id: Date.now(),
        productId: product.id,
        productName: product.name,
        farmer: product.farmer,
        quantity: Number.parseInt(quantity),
        unitPrice: product.price,
        totalPrice: product.price * Number.parseInt(quantity),
        status: "confirmed",
        orderDate: new Date().toISOString(),
        customer: window.auth.getCurrentUser().name,
        deliveryInfo: {
          name: formData.get("deliveryName"),
          email: formData.get("deliveryEmail"),
          phone: formData.get("deliveryPhone"),
          address: formData.get("deliveryAddress"),
          city: formData.get("deliveryCity"),
          state: formData.get("deliveryState"),
          zip: formData.get("deliveryZip"),
        },
        paymentMethod: formData.get("paymentMethod"),
        notes: formData.get("orderNotes") || "",
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
      }
  
      this.orders.push(order)
      this.saveUserData()
  
      // Show order confirmation
      this.showOrderComplete(order)
    }
  
    showOrderComplete(order) {
      showSection("order-complete")
  
      const orderDetails = document.getElementById("orderConfirmationDetails")
      orderDetails.innerHTML = `
        <div class="order-confirmation">
          <div class="order-info">
            <h3>Order #${order.id}</h3>
            <p><strong>Product:</strong> ${order.productName}</p>
            <p><strong>Farmer:</strong> ${order.farmer}</p>
            <p><strong>Quantity:</strong> ${order.quantity}</p>
            <p><strong>Total:</strong> $${order.totalPrice.toFixed(2)}</p>
            <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
            <p><strong>Estimated Delivery:</strong> ${new Date(order.estimatedDelivery).toLocaleDateString()}</p>
          </div>
          <div class="delivery-info">
            <h4>Delivery Address:</h4>
            <p>${order.deliveryInfo.name}</p>
            <p>${order.deliveryInfo.address}</p>
            <p>${order.deliveryInfo.city}, ${order.deliveryInfo.state} ${order.deliveryInfo.zip}</p>
            <p>Phone: ${order.deliveryInfo.phone}</p>
          </div>
        </div>
      `
  
      // Clear checkout data
      this.currentCheckoutProduct = null
    }
  
    contactFarmer(contact) {
      if (!window.auth.getCurrentUser()) {
        this.toastManager.show("Please login to contact farmers", "warning")
        return
      }
  
      window.open(`mailto:${contact}?subject=Inquiry about your products on FarmExplore`)
    }
  
    saveTip(tipId) {
      if (!window.auth.getCurrentUser()) {
        this.toastManager.show("Please login to save tips", "warning")
        return
      }
  
      if (!this.savedTips.includes(tipId)) {
        this.savedTips.push(tipId)
        this.saveUserData()
        this.toastManager.show("Tip saved successfully!", "success")
      } else {
        this.toastManager.show("Tip already saved", "info")
      }
    }
  
    shareTip(tipId) {
      const tip = this.farmingTips.find((t) => t.id === tipId)
      if (!tip) return
  
      if (navigator.share) {
        navigator.share({
          title: tip.title,
          text: tip.content,
          url: window.location.href,
        })
      } else {
        // Fallback
        const shareText = `${tip.title}\n\n${tip.content}\n\nShared from FarmExplore Group 7`
        navigator.clipboard.writeText(shareText).then(() => {
          this.toastManager.show("Tip copied to clipboard!", "success")
        })
      }
    }
  
    async loadWeatherData() {
      const weatherWidget = document.getElementById("weatherData")
      if (!weatherWidget) return
  
      try {
        // Using a free weather API (OpenWeatherMap requires API key, using mock data for demo)
        const mockWeatherData = {
          location: "Current Location",
          temperature: 72,
          condition: "Partly Cloudy",
          humidity: 65,
          windSpeed: 8,
          forecast: [
            { day: "Today", high: 75, low: 62, condition: "Sunny" },
            { day: "Tomorrow", high: 78, low: 65, condition: "Partly Cloudy" },
            { day: "Wednesday", high: 73, low: 60, condition: "Rain" },
          ],
        }
  
        weatherWidget.innerHTML = `
          <div class="weather-current">
            <h4>${mockWeatherData.location}</h4>
            <div class="temp">${mockWeatherData.temperature}°F</div>
            <div class="condition">${mockWeatherData.condition}</div>
            <div class="weather-details">
              <span>Humidity: ${mockWeatherData.humidity}%</span>
              <span>Wind: ${mockWeatherData.windSpeed} mph</span>
            </div>
          </div>
          <div class="weather-forecast">
            <h5>3-Day Forecast</h5>
            ${mockWeatherData.forecast
              .map(
                (day) => `
              <div class="forecast-day">
                <span class="day">${day.day}</span>
                <span class="condition">${day.condition}</span>
                <span class="temps">${day.high}°/${day.low}°</span>
              </div>
            `,
              )
              .join("")}
          </div>
          <div class="farming-alerts">
            <h5>Farming Alerts</h5>
            <div class="alert">🌧️ Rain expected Wednesday - good for newly planted seeds</div>
            <div class="alert">☀️ Perfect weather for harvesting this week</div>
          </div>
        `
      } catch (error) {
        weatherWidget.innerHTML = "<p>Weather data temporarily unavailable</p>"
      }
    }
  
    debounce(func, wait) {
      let timeout
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout)
          func(...args)
        }
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
      }
    }
  
    saveUserData() {
      const userData = {
        orders: this.orders,
        savedTips: this.savedTips,
        messages: this.messages,
        reviews: this.reviews,
      }
      localStorage.setItem("farmexplore_user_data", JSON.stringify(userData))
    }
  
    loadUserData() {
      const userData = localStorage.getItem("farmexplore_user_data")
      if (userData) {
        const data = JSON.parse(userData)
        this.orders = data.orders || []
        this.savedTips = data.savedTips || []
        this.messages = data.messages || []
        this.reviews = data.reviews || []
      }
    }
  
    loadDashboard() {
      // Load user-specific data when dashboard is accessed
      this.loadUserProducts()
      this.loadUserOrders()
    }
  
    loadUserProducts() {
      // This would load products created by the current user
      // For demo purposes, showing sample data
    }
  
    loadUserOrders() {
      const userOrders = document.getElementById("userOrders")
      if (!userOrders) return
  
      if (this.orders.length === 0) {
        userOrders.innerHTML = "<p>No orders yet. Start shopping in the marketplace!</p>"
        return
      }
  
      userOrders.innerHTML = this.orders
        .map(
          (order) => `
        <div class="order-card">
          <h4>Order #${order.id}</h4>
          <p><strong>${order.productName}</strong> from ${order.farmer}</p>
          <p>Quantity: ${order.quantity} | Total: $${order.totalPrice.toFixed(2)}</p>
          <p>Status: <span class="status-${order.status}">${order.status}</span></p>
          <p>Order Date: ${new Date(order.orderDate).toLocaleDateString()}</p>
        </div>
      `,
        )
        .join("")
    }
  
    addProduct() {
      if (!window.auth.getCurrentUser()) {
        this.toastManager.show("Please login to add products", "warning")
        return
      }
  
      const form = document.getElementById("addProductForm")
      const formData = new FormData(form)
  
      const product = {
        id: Date.now(),
        name: document.getElementById("productName").value,
        category: document.getElementById("productCategory").value,
        description: document.getElementById("productDescription").value,
        price: Number.parseFloat(document.getElementById("productPrice").value),
        unit: document.getElementById("productUnit").value,
        quantity: Number.parseInt(document.getElementById("productQuantity").value),
        location: document.getElementById("productLocation").value,
        contact: document.getElementById("productContact").value || window.auth.getCurrentUser().email,
        farmer: window.auth.getCurrentUser().name,
        image: "/assorted-farm-products.png",
        rating: 0,
        reviews: 0,
        organic: false,
        inSeason: true,
      }
  
      this.products.push(product)
      this.toastManager.show("Product added successfully!", "success")
      form.reset()
  
      // Refresh products if on marketplace
      if (document.getElementById("marketplace").classList.contains("active")) {
        this.loadProducts()
      }
    }
  }
  
  class ToastManager {
    constructor() {
      this.createToastContainer()
    }
  
    createToastContainer() {
      if (!document.getElementById("toast-container")) {
        const container = document.createElement("div")
        container.id = "toast-container"
        container.className = "toast-container"
        document.body.appendChild(container)
      }
    }
  
    show(message, type = "info", duration = 5000) {
      const toast = document.createElement("div")
      toast.className = `toast toast-${type}`
      toast.innerHTML = `
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
      `
  
      document.getElementById("toast-container").appendChild(toast)
  
      // Auto remove after duration
      setTimeout(() => {
        if (toast.parentElement) {
          toast.remove()
        }
      }, duration)
    }
  }
  
  // Global functions that work with the app instance
  function showSection(sectionId) {
    if (window.app) {
      window.app.showSection(sectionId)
    }
  }
  
  function showTab(tabId) {
    if (window.app) {
      window.app.showTab(tabId)
    }
  }
  
  function filterProducts() {
    if (window.app) {
      window.app.filterProducts()
    }
  }
  
  function showLoginModal() {
    document.getElementById("loginModal").style.display = "block"
  }
  
  function showRegisterModal() {
    document.getElementById("registerModal").style.display = "block"
  }
  
  function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none"
  }
  
  function logout() {
    if (window.auth) {
      window.auth.logout()
    }
  }
  
  // Initialize the application
  document.addEventListener("DOMContentLoaded", () => {
    try {
      window.app = new FarmExploreApp()
      window.app.showSection("home")
  
      if ("performance" in window) {
        window.addEventListener("load", () => {
          const loadTime = performance.now()
          console.log(`FarmExplore loaded in ${Math.round(loadTime)}ms`)
        })
      }
  
      // Checkout form handler
      const checkoutForm = document.getElementById("checkoutForm")
      if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
          e.preventDefault()
          const formData = new FormData(checkoutForm)
          window.app.processCheckout(formData)
        })
      }
  
      // Payment method change handler
      const paymentMethod = document.getElementById("paymentMethod")
      if (paymentMethod) {
        paymentMethod.addEventListener("change", function () {
          const cardDetails = document.getElementById("cardDetails")
          if (this.value === "card") {
            cardDetails.style.display = "block"
            cardDetails.querySelectorAll("input").forEach((input) => (input.required = true))
          } else {
            cardDetails.style.display = "none"
            cardDetails.querySelectorAll("input").forEach((input) => (input.required = false))
          }
        })
      }
    } catch (error) {
      console.error("Failed to initialize FarmExplore app:", error)
      document.body.innerHTML = `
        <div style="text-align: center; padding: 2rem; color: #721c24; background: #f8d7da; margin: 1rem; border-radius: 5px;">
          <h2>Application Error</h2>
          <p>Sorry, there was an error loading the application. Please refresh the page and try again.</p>
        </div>
      `
    }
  })
  
  // Service Worker registration
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => console.log("SW registered"))
      .catch((error) => console.log("SW registration failed"))
  
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (window.app && window.app.toastManager) {
        window.app.toastManager.show("App updated! Refresh for the latest version.", "info", 10000)
      }
    })
  }
  
  // Global function to update checkout total
  window.updateCheckoutTotal = () => {
    if (window.app) {
      window.app.updateCheckoutTotal()
    }
  }
  