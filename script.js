
        // Food items data
        const foodItems = [
            {
                id: 1,
                name: "Classic Cheeseburger",
                description: "Juicy beef patty with cheese, lettuce, tomato, and special sauce",
                price: 199,
                category: "burgers",
                image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=999&q=80"
            },
            {
                id: 2,
                name: "Veggie Supreme Burger",
                description: "Grilled vegetable patty with avocado, sprouts, and garlic mayo",
                price: 179,
                category: "burgers",
                image: "https://images.unsplash.com/photo-1550317138-10000687a72b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=920&q=80"
            },
            {
                id: 3,
                name: "Margherita Pizza",
                description: "Classic pizza with tomato sauce, mozzarella, and fresh basil",
                price: 299,
                category: "pizza",
                image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },
            {
                id: 4,
                name: "Pepperoni Feast",
                description: "Loaded with double pepperoni and extra cheese",
                price: 349,
                category: "pizza",
                image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            },                    
            {
                id: 5,
                name: "Strawberry Cheesecake",
                description: "Creamy cheesecake on a biscuit base with fresh strawberry topping",
                price: 169,
                category: "desserts",
                image: "https://images.unsplash.com/photo-1578775887804-699de7086ff9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80"
            },        
            {
                id: 6,
                name: "Iced Mocha",
                description: "Espresso with chocolate, milk and ice, topped with whipped cream",
                price: 129,
                category: "drinks",
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            }
        ];

        // Cart array
        let cart = [];
        
        // DOM Elements
        const cartIcon = document.getElementById('cartIcon');
        const cartModal = document.getElementById('cartModal');
        const closeCart = document.getElementById('closeCart');
        const overlay = document.getElementById('overlay');
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const subtotal = document.getElementById('subtotal');
        const total = document.getElementById('total');
        const foodGrid = document.querySelector('.food-grid');
        const categoryButtons = document.querySelectorAll('.category-btn');
        
        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            renderFoodItems();
            setupEventListeners();
        });
        
        // Render food items to the grid
        function renderFoodItems(category = 'all') {
            foodGrid.innerHTML = '';
            
            const filteredItems = category === 'all' 
                ? foodItems 
                : foodItems.filter(item => item.category === category);
            
            filteredItems.forEach(item => {
                const foodCard = document.createElement('div');
                foodCard.className = 'food-card';
                foodCard.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="food-img">
                    <div class="food-info">
                        <h3 class="food-title">${item.name}</h3>
                        <p class="food-desc">${item.description}</p>
                        <div class="food-footer">
                            <div class="food-price">₹${item.price}</div>
                            <button class="add-to-cart" data-id="${item.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                `;
                foodGrid.appendChild(foodCard);
            });
            
            // Add event listeners to the new Add to Cart buttons
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    addToCart(id);
                });
            });
        }
        
        // Set up event listeners
        function setupEventListeners() {
            // Cart open/close
            cartIcon.addEventListener('click', openCart);
            closeCart.addEventListener('click', closeCartModal);
            overlay.addEventListener('click', closeCartModal);
            
            // Category buttons
            categoryButtons.forEach(button => {
                button.addEventListener('click', () => {
                    // Remove active class from all buttons
                    categoryButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    button.classList.add('active');
                    // Filter items by category
                    renderFoodItems(button.getAttribute('data-category'));
                });
            });
        }
        
        // Open cart modal
        function openCart() {
            cartModal.classList.add('active');
            overlay.classList.add('active');
            renderCartItems();
        }
        
        // Close cart modal
        function closeCartModal() {
            cartModal.classList.remove('active');
            overlay.classList.remove('active');
        }
        
        // Add item to cart
        function addToCart(id) {
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity++;
            } else {
                const foodItem = foodItems.find(item => item.id === id);
                cart.push({
                    ...foodItem,
                    quantity: 1
                });
            }
            
            updateCartCount();
            // Show cart if not already open
            if (!cartModal.classList.contains('active')) {
                openCart();
            } else {
                renderCartItems();
            }
        }
        
        // Update cart count
        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = count;
        }
        
        // Render cart items
        function renderCartItems() {
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align: center; padding: 2rem;">Your cart is empty</p>';
                subtotal.textContent = '₹0.00';
                total.textContent = '₹40.00';
                return;
            }
            
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">₹${item.price * item.quantity}</div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn minus" data-id="${item.id}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });
            
            // Calculate subtotal
            const subTotalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            subtotal.textContent = `₹${subTotalValue.toFixed(2)}`;
            total.textContent = `₹${(subTotalValue + 40).toFixed(2)}`;
            
            // Add event listeners to quantity buttons
            document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    updateQuantity(id, -1);
                });
            });
            
            document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const id = parseInt(e.currentTarget.getAttribute('data-id'));
                    updateQuantity(id, 1);
                });
            });
        }
        
        // Update item quantity in cart
        function updateQuantity(id, change) {
            const item = cart.find(item => item.id === id);
            
            if (item) {
                item.quantity += change;
                
                // Remove item if quantity reaches zero
                if (item.quantity <= 0) {
                    cart = cart.filter(item => item.id !== id);
                }
                
                updateCartCount();
                renderCartItems();
            }
        }
