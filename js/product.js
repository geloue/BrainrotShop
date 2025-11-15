       const thumbnails = document.querySelectorAll('.thumbnail');
       const mainImage = document.getElementById('mainImage');

       thumbnails.forEach(thumb => {
           thumb.addEventListener('click', function() {
               thumbnails.forEach(t => t.classList.remove('active'));

               this.classList.add('active');

               mainImage.src = this.getAttribute('data-image');
           });
       });

       const quantityInput = document.getElementById('quantity');
       const decreaseBtn = document.getElementById('decreaseQty');
       const increaseBtn = document.getElementById('increaseQty');
       decreaseBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue > 1) {
            quantityInput.value = currentValue - 1;
        }
    });

    increaseBtn.addEventListener('click', function() {
        let currentValue = parseInt(quantityInput.value);
        if (currentValue < 10) {
            quantityInput.value = currentValue + 1;
        }
    });

    const variantOptions = document.querySelectorAll('.variant-option');
    
    variantOptions.forEach(option => {
        option.addEventListener('click', function() {
            variantOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
        });
    });


    const tabHeaders = document.querySelectorAll('.tab-header');
    const tabContents = document.querySelectorAll('.tab-content');

    tabHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            tabHeaders.forEach(h => h.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    const addToCartBtn = document.querySelector('.btn-primary');
    
    addToCartBtn.addEventListener('click', function() {
        const quantity = quantityInput.value;
        const selectedVariant = document.querySelector('.variant-option.selected').textContent;
        
        // alert(Добавлено в корзину: Кибер-воин (${selectedVariant}) x${quantity});
        
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });