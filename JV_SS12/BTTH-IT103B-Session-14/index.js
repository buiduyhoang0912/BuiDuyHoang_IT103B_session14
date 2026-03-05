let product = [
    {
        id: 1,
        name : "Bánh chưng bánh khúc",
        price: 150000,
    },
    {
        id: 2,
        name : "Giò Lụa Ước Lễ",
        price: 180000,
    },
    {
        id: 3,
        name : "Cành Đào Nhật Tân",
        price: 500000,
    },

    {
        id: 4,
        name : "Mứt Tết Thập Cẩmc",
        price: 120000,
    },
    {
        id: 5,
        name : "Lì Xì May Mắn",
        price: 20000,
    },
    {
        id: 6,
        name : "Dưa Hấu Khắc Chữ",
        price: 60000,
    },
]
let cart =[
    {
        id: 5,
        name : "Lì Xì May Mắn",
        price: 20000,
    },
    {
        id: 6,
        name : "Dưa Hấu Khắc Chữ",
        price: 60000,
    },
]
function render(){
    let html="";
    for (let i = 0; i < product.length; i++) {
        html += ` <div class="product-card">
                    <img src="/img/banhchung.webp" alt="">
                    <h3>${product[i].name}</h3>
                    <p class="price">${product[i].price}đ</p>
                    <button class="btn-add" id="btn-add" onclick = "addTo(${i})">Thêm vào giỏ</button>
                </div>`
    }
    document.getElementById("product-list").innerHTML = html;
}
render();
 function rencart() {
    let str = ""
    for (let i = 0; i < cart.length; i++) {
        const element = cart[i];
        str += `<li>
                        <span class="cart-item-name">${cart[i].name}</span>
                        <div>
                            <span class="cart-item-price">${cart[i].price}</span>
                            <button class="btn-remove">X</button>
                        </div>
                    </li>`
    }
    document.getElementById("cart-list").innerHTML = str;
    let sum = cart.reduce(function(i,j){
        return i + j.price
    },0)
    document.getElementById("total").innerHTML = sum + "đ";
 }
 rencart();
 function addTo(index) {
    console.log("thêm sản phẩm",index);
    cart.push(product[index]);
    rencart();
   
 }