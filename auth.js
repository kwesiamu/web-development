// Authentication System
class AuthSystem {
    constructor() {
      this.users = JSON.parse(localStorage.getItem("farmexplore_users") || "[]")
      this.currentUser = JSON.parse(localStorage.getItem("farmexplore_current_user") || "null")
      this.init()
    }
  
    init() {
      // Update UI based on authentication state
      this.updateAuthUI()
  
      // Set up form event listeners
      this.setupEventListeners()
    }
  
    setupEventListeners() {
      // Login form
      const loginForm = document.getElementById("loginForm")
      if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
          e.preventDefault()
          this.handleLogin()
        })
      }
  
      // Register form
      const registerForm = document.getElementById("registerForm")
      if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
          e.preventDefault()
          this.handleRegister()
        })
      }
    }
  
    handleLogin() {
      const email = document.getElementById("loginEmail").value
      const password = document.getElementById("loginPassword").value
  
      // Find user
      const user = this.users.find((u) => u.email === email && u.password === password)
  
      if (user) {
        this.currentUser = user
        localStorage.setItem("farmexplore_current_user", JSON.stringify(user))
        this.updateAuthUI()
        this.closeModal("loginModal")
        this.showMessage("Login successful!", "success")
  
        // Show dashboard if user is logged in
        document.getElementById("dashboardLink").style.display = "block"
      } else {
        this.showMessage("Invalid email or password", "error")
      }
    }
  
    handleRegister() {
      const name = document.getElementById("registerName").value
      const email = document.getElementById("registerEmail").value
      const password = document.getElementById("registerPassword").value
      const userType = document.getElementById("userType").value
  
      // Check if user already exists
      if (this.users.find((u) => u.email === email)) {
        this.showMessage("User with this email already exists", "error")
        return
      }
  
      // Create new user
      const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        userType,
        createdAt: new Date().toISOString(),
        products: [],
        orders: [],
      }
  
      this.users.push(newUser)
      localStorage.setItem("farmexplore_users", JSON.stringify(this.users))
  
      this.currentUser = newUser
      localStorage.setItem("farmexplore_current_user", JSON.stringify(newUser))
  
      this.updateAuthUI()
      this.closeModal("registerModal")
      this.showMessage("Registration successful!", "success")
  
      // Show dashboard for new user
      document.getElementById("dashboardLink").style.display = "block"
    }
  
    logout() {
      this.currentUser = null
      localStorage.removeItem("farmexplore_current_user")
      this.updateAuthUI()
      this.showMessage("Logged out successfully", "success")
  
      // Hide dashboard and go to home
      document.getElementById("dashboardLink").style.display = "none"
      window.location.href = "#home" // Assuming showSection is a function that changes the URL hash to show a section
    }
  
    updateAuthUI() {
      const authButtons = document.getElementById("authButtons")
      const userMenu = document.getElementById("userMenu")
      const userName = document.getElementById("userName")
  
      if (this.currentUser) {
        authButtons.style.display = "none"
        userMenu.style.display = "flex"
        userName.textContent = this.currentUser.name
      } else {
        authButtons.style.display = "flex"
        userMenu.style.display = "none"
      }
    }
  
    closeModal(modalId) {
      document.getElementById(modalId).style.display = "none"
    }
  
    showMessage(message, type) {
      // Remove existing messages
      const existingMessages = document.querySelectorAll(".message")
      existingMessages.forEach((msg) => msg.remove())
  
      // Create new message
      const messageDiv = document.createElement("div")
      messageDiv.className = `message ${type}`
      messageDiv.textContent = message
  
      // Insert at top of main content
      const main = document.querySelector("main")
      main.insertBefore(messageDiv, main.firstChild)
  
      // Remove message after 5 seconds
      setTimeout(() => {
        messageDiv.remove()
      }, 5000)
    }
  
    isAuthenticated() {
      return this.currentUser !== null
    }
  
    getCurrentUser() {
      return this.currentUser
    }
  
    requireAuth() {
      if (!this.isAuthenticated()) {
        this.showMessage("Please login to access this feature", "error")
        showLoginModal()
        return false
      }
      return true
    }
  }
  
  // Initialize authentication system
  const auth = new AuthSystem()
  
  // Global functions for modal handling
  function showLoginModal() {
    document.getElementById("loginModal").style.display = "block"
  }
  
  function showRegisterModal() {
    document.getElementById("registerModal").style.display = "block"
  }
  
  function closeModal(modalId) {
    auth.closeModal(modalId)
  }
  
  function logout() {
    auth.logout()
  }
  
  // Close modals when clicking outside
  window.addEventListener("click", (e) => {
    const modals = document.querySelectorAll(".modal")
    modals.forEach((modal) => {
      if (e.target === modal) {
        modal.style.display = "none"
      }
    })
  })
  
  // Function to change section based on URL hash
  function showSection(sectionId) {
    const sections = document.querySelectorAll("section")
    sections.forEach((section) => {
      section.style.display = section.id === sectionId ? "block" : "none"
    })
  }
  