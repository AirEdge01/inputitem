let productArray = localStorage['product'] ? JSON.parse(localStorage['product']) : []
displayProducts()


function addToCart() {
    const name = productName.value;
    const price = productPrice.value;
    const quantity = productQuantity.value;

    const product = { name: name, price: price, quantity:quantity };


    productArray.push(product);
    localStorage.setItem('product', JSON.stringify(productArray));
    console.log(productArray);
    displayProducts();
}

function displayProducts() {
    if  (localStorage['product'] != undefined){

        message.innerHTML   =   ''
    
        for (let index = 0; index < productArray.length; index++) {
            document.getElementById('message').innerHTML += `
            <div class  = "bg-light text-danger text-center rounded-3 p-3 "> Product Name: ${productArray[index].name}  <br>   Product Price: ₦ ${productArray[index].price}  <br> Product Quantity: ${productArray[index].quantity}</div>`
        }
    
        // productArray = []
        productName.value = ''
        productPrice.value = ''
        productQuantity.value = ''
    }   else{
        message.innerHTML   =   `<p style= color-white>.</p>`
    }
}
