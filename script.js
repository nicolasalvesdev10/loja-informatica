/*Menu sanduíche aparece e desaparece*/

document.addEventListener("DOMContentLoaded", function () { /*O navegador só executa o que está dentro dessa função quando todo o HTML da página tiver sido lido e carregado*/
    const mobileMenuIcon = document.querySelector('.mobile-menu-icon');/*Cria uma variável chamada mobileMenuIcon e guarda nela o ícone do menu sanduíche*/
    const menu = document.querySelector('   .menu'); /*Faz o mesmo que a linha anterior, mas guarda a lista de links do menu (<nav class="menu">)*/

    mobileMenuIcon.addEventListener("click", function () { /*Adiciona um "escutador" de eventos. O JavaScript fica "ouvindo" e espera o clique no ícone.
Quando o clique acontece, ele executa a função que está dentro.*/
        menu.classList.toggle('mobile-menu-open') /*O toggle funciona como um interruptor de luz. se não tem a classe .mobile-menu-open, ele adiciona
se tem, ele remove*/
    })
})

/*Filtro de produtos*/

document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll('.products-nico');

    sections.forEach(section => {
        const menuItems = section.querySelectorAll('.products-filter-brands ul li');
    })
})


//filtro de produtos

document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll('.products-nico');

    sections.forEach(section => {
        const menuItems = section.querySelectorAll('.product-filter-brands ul li');
        const productCards = section.querySelectorAll('.card-new-products');

        const state = {
            activeBrand: "todos", // Deixe tudo em minúsculo aqui
            activeType: "todos"
        };

        function updateCards() {
            productCards.forEach(card => {
                // Pegamos os valores e convertemos para minúsculo para comparar sem erro
                const brand = (card.getAttribute('data-brand') || "").toLowerCase();
                const type = (card.getAttribute('data-products-type') || "").toLowerCase();

                const activeBrandLower = state.activeBrand.toLowerCase();
                const activeTypeLower = state.activeType.toLowerCase();

                const matchBrand = activeBrandLower === 'todos' || activeBrandLower === brand;
                const matchType = activeTypeLower === 'todos' || activeTypeLower === type;

                if (matchBrand && matchType) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }

        menuItems.forEach(item => {
            item.addEventListener("click", () => {
                // Remove a classe ativa de todos (verifique se o nome no CSS é com ou sem 's')
                menuItems.forEach(menuItem => {
                    menuItem.classList.remove('product-brand-active');
                    menuItem.classList.remove('products-brand-active');
                });

                item.classList.add('product-brand-active');

                // Atualiza o estado com o valor do clique
                state.activeBrand = item.getAttribute('data-brand') || "todos";
                state.activeType = item.getAttribute('data-products-type') || "todos";

                updateCards();
            });
        });

        // Chama a primeira vez para mostrar os produtos ao carregar
        updateCards();
    });
});

/*Slider de patrocinadores*/

window.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector('.slider-sponsors');

    if (!slider) return; //verifica se o elemento existe

    const images = slider.querySelectorAll('img'); //busca a imagem

    if (images.length === 0) return;    

    images.forEach(image => {
        const clone = image.cloneNode(true);
        slider.appendChild(clone);
    });
    const totalWidth = images.length * (images[0].offsetWidth + 20);

    slider.style.width = `${totalWidth}px`;

    let currentPosition = 0;

    const moveSlider = () => {
        currentPosition -= 1;
        if (currentPosition <= -totalWidth / 2) {
            currentPosition = 0;
        }

        slider.style.transform = `translateX(${currentPosition}px)`;
        requestAnimationFrame(moveSlider);
    }

    requestAnimationFrame(moveSlider);
})

//slider depoimentos

window.addEventListener('DOMContentLoaded', () => {
    const testimonials = document.querySelectorAll('.testimonial');
    const controls = document.querySelectorAll('.controls-testimonial span');

if (testimonials.length === 0) return;

    const firtsTestimonial = testimonials[0];
    const firstControl = controls[0];

    // Esconde todos os depoimentos
    testimonials.forEach(testimonial => testimonial.style.display = 'none');
    
    // Mostra o primeiro (agora garantimos que ele existe)
    if (firtsTestimonial) {
        firtsTestimonial.style.display = "block";
    }

    controls.forEach(control => {
        control.addEventListener("click", () => {
            const targetSlide = control.getAttribute('data-slide');
            controls.forEach(c => c.classList.remove('active-testimonial'));
            control.classList.add('active-testimonial');

            testimonials.forEach(testimonials => testimonials.style.display = 'none');

            const testimonialShow = document.querySelector(`.testimonial[data-slide = "${targetSlide}"]`);

            testimonialShow.style.display = "block";
        })
    })

    firstControl.classList.add("active-testimonial");
});

/*Manipulação do carrinho de produtos*/

const productsArray = [];

function increaseQuantity(event) {
    const quantityElement = event.target.parentElement.querySelector('.number-quantity');
    const quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
}

function decreaseQuantity(event) {
    const quantityElement = event.target.parentElement.querySelector('.number-quantity');
    const quantity = parseInt(quantityElement.textContent);

    if (quantity > 0) {
        quantityElement.textContent = quantity - 1;
    }
}

function updateCart(quantityProducts) {
    const cart = document.querySelector('.items-cart');
    cart.textContent = quantityProducts;
}

function addProductToCart(event) {
    const productCard = event.target.closest('.card-new-products');
    const productName = productCard.querySelector('.info-product h3').textContent;
    const priceText = productCard.querySelector('.new-price').textContent;
    const price = parseFloat(priceText.replace('R$', ''));
    const productImg = productCard.querySelector(".img-product");
    const srcProduct = productImg.getAttribute("src");

    const quantityElement = productCard.querySelector('.number-quantity');

    let quantity = parseInt(quantityElement.textContent);

    const existingProductIndex = productsArray.findIndex((product) => product.productName === productName);

    if (quantity > 0) {
        if (existingProductIndex !== -1) {
            productsArray[existingProductIndex].quantity = quantity;
        } else {
            productsArray.push({
                productName: productName,
                price: price,
                productImg: srcProduct,
                quantity: quantity
            });
        }
    } else {
        if (existingProductIndex !== -1) {
            productsArray.splice(existingProductIndex, 1);
        }
    }

    localStorage.setItem("productsArray", JSON.stringify(productsArray));

    updateCart(productsArray ? productsArray.length : 0);
}


const increaseButtons = document.querySelectorAll('.increase-quantity');
const decreaseButtons = document.querySelectorAll('.decrease-quantity');
const addCartButtons = document.querySelectorAll('.confirm-add-cart');

increaseButtons.forEach(button => {
    button.addEventListener("click", increaseQuantity);
})

decreaseButtons.forEach(button => {
    button.addEventListener("click", decreaseQuantity);
})

addCartButtons.forEach(button => {
    button.addEventListener("click", addProductToCart);
})

//carrinho

const inputCep = document.querySelector("#cep");
const inputStreet = document.querySelector("#street");
const inputCity = document.querySelector("#city");
const inputState = document.querySelector("#state");
const inputNeighborhood = document.querySelector("#neighborhood");
const inputComplement = document.querySelector("#number");
const savedProductsArray = JSON.parse(localStorage.getItem("productsArray")) || [];

function searchCep() {
    const typedCep = inputCep.value.trim().replace(/\D/g, "");
    /*O método trim() remove os espaços em branco do início e do fim da string, e o replace(/\D/g, "") remove todos os caracteres que não são dígitos, deixando apenas os números do CEP.*/

    fetch(`https://viacep.com.br/ws/${typedCep}/json/`).then((response) => {
        if (!response.ok) {
            console.error('Não foi possível obter o CEP informado');
        }
        return response.json();
    })
        .then((data) => {
            inputCity.value = data.localidade;
            inputState.value = data.uf;
            inputNeighborhood.value = data.bairro;
            inputStreet.value = data.logradouro;
        }).catch((error) => {
            console.error('Erro:', error)
        })
}

window.addEventListener("DOMContentLoaded", function () {
    const tbody = document.querySelector(".info-products-order tbody");

    if (!tbody || !savedProductsArray || savedProductsArray.length === 0) {
        return; 
    }

    for (const product of savedProductsArray) {
        const row = document.createElement("tr");
        const nameCell = this.document.createElement("td");
        nameCell.innerHTML = `<div class="product-cart">
                        <img src=${product.productImg} alt="${product.productName}" width="100px"/>
                        ${product.productName}
                        </div>`;
        const priceCell = document.createElement("td");
        priceCell.textContent = `R$ ${product.price.toFixed(2)}`;

        const quantityCell = document.createElement("td");
        quantityCell.textContent = product.quantity;

        const subTotalCell = document.createElement("td");
        const subTotal = product.price * product.quantity;
        subTotalCell.textContent = `R$ ${subTotal.toFixed(2)}`;

        row.appendChild(nameCell);
        row.appendChild(priceCell);
        row.appendChild(quantityCell);
        row.appendChild(subTotalCell);
        tbody.appendChild(row);
    }

    const sectionProductsMobile = document.querySelector(".info-products-order-mobile");

    if(sectionProductsMobile && savedProductsArray){
        for(const product of savedProductsArray){
            const ul = document.createElement("ul");
            const nameProduct = document.createElement("li");
            nameProduct.innerHTML = `Item: <span>${product.productName}
            <img src=${product.productImg} alt="${product.productName}" width="100px"/></span>`;

            const priceProduct = document.createElement("li");
            priceProduct.innerHTML = `Preço: <span>R$${product.price.toFixed(2)}</span>`

            const quantityProduct = document.createElement("li");
            quantityProduct.innerHTML = `Qtde: <span>${product.quantity}</span>`

            const subtotalProduct = document.createElement("li");
            const subtotalP = product.price * product.quantity;
            subtotalProduct.innerHTML = `Subtotal: <span>${subtotalP.toFixed(2)}</span>`

            ul.appendChild(nameProduct);
            ul.appendChild(priceProduct);
            ul.appendChild(quantityProduct);
            ul.appendChild(subtotalProduct);
            sectionProductsMobile.appendChild(ul);
        }
    }

    })

    function clearCart(){
        localStorage.removeItem("productsArray");
        inputCep.value = "";
        inputStreet.value = "";
        inputCity.value = "";
        inputState.value = "";
        inputNeighborhood.value = "";
        location.reload();
    }

 window.addEventListener("DOMContentLoaded", function() {
    const totalOrder = savedProductsArray ? savedProductsArray.reduce((acumulador, produto) => {
        return acumulador + (produto.price * produto.quantity);
    }, 0) : 0;

    const subtotal = document.querySelector("#subtotal-value");
    if (subtotal) subtotal.textContent = totalOrder.toFixed(2);

    const shipmentElement = document.querySelector("#shipment-value");
    const shipmentValue = shipmentElement ? 
        parseFloat(shipmentElement.textContent.replace("R$", "").replace(",", ".")) : 0;

    const totalOrderField = document.querySelector("#total-order-value");

    if (totalOrderField) {
        const valorFinalDaCompra = totalOrder + shipmentValue;
        
        totalOrderField.textContent = valorFinalDaCompra.toFixed(2);
    }
});

 window.addEventListener("DOMContentLoaded", function(){
        updateCart(savedProductsArray ? savedProductsArray.length : 0);
    })


 function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);

    if (section) {
        let scrollOffset = section.offsetTop - (window.innerHeight - section.clientHeight) / 2;

        window.scrollTo({
            top: scrollOffset,
            behavior: 'smooth'
        });
    }
}

window.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const sectionId = link.getAttribute("href");
            
            if (sectionId.startsWith("#")) {
                scrollToSection(sectionId);
            }
        });
    });
});

