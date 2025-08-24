( ()=> {

const container = document.querySelector(".Section1");
const headElement = document.getElementsByTagName("head")[0];
let carouselCont;

function init() {
    
    
    if(window.location.pathname !== "/"){
        console.log("wrong page");
        return;
    }

    buildHTML();
    buildCSS();
    buildCarousel();
}


const buildHTML = () => {
    //console.log("we're here");
    const html = `
            <div class="carousel-container">
            <div class="arrow" onclick="leftArrow()" >
            <i class="fa-solid fa-arrow-left" onclick="leftArrow()">
            </i></div>
            <div class="carousel">
                <div class="carousel-banner">Beğenebileceğinizi düşündüklerimiz</div>
                <div class="carousel-slider"></div>            
            </div>
            <div class="arrow" onclick="rightArrow()" >
            <i class="fa-solid fa-arrow-right" onclick="rightArrow()">
            </i></div>
        </div>    
        `;

        container.insertAdjacentHTML('afterEnd', html);
        carouselCont = document.querySelector(".carousel-slider");
};

const buildCSS = () => {
    const css = `
    <link 
  rel="stylesheet" 
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
  </link>
    <style>

    @media (min-width: 992px){
        .carousel{
            max-width: 900px;
        }
    }

    @media (min-width: 768px){
        .carousel{
            max-width: 700px;
        }
    }


    @media (min-width: 576px){
        .carousel{
            max-width: 520px;
        }
    }

    :root {
    --banner-bg: #fef6eb;
    --banner-text: #f28e00;
    --card-border: #f3f3f3;
    --hover-border: #f28e00;
    --radius: 35px;
    --sale: #00a365;
}

* {
    box-sizing: border-box;
    text-decoration: none;
}

.carousel-container {
    min-width: 100%;
    display:flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap:15px;
    color:#7d7d7d;
    margin:10px;
}

.arrow {
    width:40px;
    height:40px;
    border-radius: 50%;
    background-color: var(--banner-bg);
    color: var(--banner-text);
    font-size: large;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 1000;
}

.arrow:hover{
    background-color: white;
    border:1px solid var(--banner-text);
}

.carousel {
    flex: 1 1 auto;
    display:flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
    max-width: calc(100% - 150px);
}

.carousel-banner {
    background-color: var(--banner-bg);
    color: var(--banner-text);
    font-family: Quicksand-Bold;
    font-size: 28px;
    font-weight: 700;
    border-top-left-radius: 35px;
    border-top-right-radius: 35px;
    padding: 20px;
    padding-left: 60px;
}

.carousel-slider {
    display: flex;
    flex-direction: row;
    gap: 15px;
    overflow-x: scroll;
    scroll-behavior: smooth;
    padding-bottom: 25px;
    box-shadow: 15px 15px 30px 0 #ebebeb80;
    border-bottom-left-radius: 35px;
    border-bottom-right-radius: 35px;
}

::-webkit-scrollbar {
    display:none;
}

.card-wrapper{
    display:flex;
    flex-direction: column;
    border: 1px solid var(--card-border);
    border-radius: 10px;
    justify-content: center;
    align-items: center;
    position: relative;
}


.card {
    height: 100%;
    width: fit-content;
    padding:10px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border: 2.5px solid transparent;
}


a{
    display: flex;
    flex-direction: column;
    align-items: center;
    color:#7d7d7d;
    gap:5px;
    font-family: Poppins;
}

a:visited{
    color:#7d7d7d;
}

.card:hover{
    border: 2.5px solid orange;
    border-radius: 10px;
}

.img-wrapper {
    max-width: 300px;
    max-height: 300px;
    padding: 5px;
}

.description-wrapper {
    width:100%;
    font-size:1.2rem;
    font-weight: 500;
}

b {
    font-weight: bold;
}

.review-wrapper {
    width:100%;
    height: 30px;
    font-size:1.2rem;
    visibility:hidden;
}

.price-wrapper {
    width:100%;
    height: 60px;
}

.original-price {
    height: 20px;
    
    font-size: 1.4rem;
}

.og-price {
    text-decoration: line-through;
}

.price {
    font-size: 2.2rem;
    font-weight: bold;
}

.promo {
    height: 30px;
}

.add-to-cart{
    width: 80%;
    background-color: var(--banner-bg);
    color: var(--banner-text);
    font-size:large;
    font-weight:700;
    font-family: Quicksand-bold;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
    border-radius: 20px;
}


.like{
    display:flex;
    flex-direction:row;
    align-items: center;
    justify-content: center;
    text-align: center;
    background-color: white;
    width:50px;
    height:50px;
    border-radius: 50%;
    z-index: 100;
    position: absolute;
    top: 10px;
    right: 15px;
    font-size: 25px;
    font-weight: 80;
    color: var(--banner-text);
    box-shadow: 0 2px 4px 0 #00000024;
}

.no-eyes{
    visibility: hidden;
}

.green {
    color: var(--sale);
}

.prices{
    display:flex;
    flex-direction: row;
    align-items:center;
    gap:5px;
}

.sale-amount{
    color: var(--sale);
    font-size: 1.8rem;
    font-weight:bold;
}

.sale-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    background-color: var(--sale);
    width: 20px;
    height: 20px;
    border-radius: 50%;
    color:white;
    font-size: 15px;
    text-decoration: none;
}

.arrow{
    z-index: 100;
}
    </style>
        `

        headElement.insertAdjacentHTML('afterEnd', css);
}





async function getItems() {


    const url = "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json";
    try {
        const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status2: ${response.status}`);
    }

    const result = await response.json();
    console.log("boo: ", result)
    return result;
  } catch (error) {
    console.error("3 ", error.message);
  }
}

async function buildCarousel() {
    
    let itemsArr;
    if(localStorage.getItem("localArr")){;
        itemsArr = JSON.parse(localStorage.getItem("localArr"));
        console.log("Pulled data from localStorage");
    }else{
        itemsArr = await getItems();
        localStorage.setItem("localArr", JSON.stringify(itemsArr));
    }
    
    for(let i = 0; i < itemsArr.length; i++){
        const itemID = itemsArr[i].id;
        const itemBrand = itemsArr[i].brand;
        const itemName = itemsArr[i].name;
        const itemURL = itemsArr[i].url;
        const itemImg = itemsArr[i].img;
        let itemPrice = itemsArr[i].price;
        let itemOGPrice = itemsArr[i].original_price;
        let sale = parseInt((itemOGPrice - itemPrice ) / itemOGPrice * 100);
        
        if(itemOGPrice < itemPrice){
            itemPrice = itemOGPrice;
        }
        
        let saleBoolean = itemPrice < itemOGPrice;

        

        if(!(localStorage.getItem("heart" + i))){
            localStorage.setItem("heart" + i, false);
        }
     

        let cardWrapper = document.createElement("div");
        cardWrapper.className = "card-wrapper";

        cardWrapper.innerHTML = `
        <div class="card" id=${itemID} >
            <a href=${itemURL} target="_blank">
                <div class="img-wrapper">
                    <img src=${itemImg} height=250 width=250 />
                </div>
                <div class="description-wrapper">
                    <div class="description"><b>${itemBrand} -</b> ${itemName}</div>
                    <div class="review-wrapper">
                        <span class="stars">stars here</span>
                        <span class="review-count">(??)</span> 
                    </div>
                    <div class="price-wrapper">
                        <div class="${(!saleBoolean)? "original-price no-eyes" : "original-price prices"}">
                            <span class="og-price">${itemOGPrice}</span>
                            <span class="sale-amount">${sale + "%"}</span>
                            <span class="sale-icon"><i class="fa-solid fa-arrow-down"></i></span>
                        </div>       
                        <div class="${(saleBoolean)? "green price" : "price"}">${itemPrice}</div>
                    </div>
                    
                </div>
                <div class="promo"></div>
                <div class="add-to-cart">Sepete Ekle</div> 
                
            </a>
            <div class="like" onclick="heartClick(this.id)" id=${"heart" + i} ><i class="${localStorage.getItem("heart" + i) === "true" ? "fa-solid" : "fa-regular"} fa-heart"></i></div>
            
        </div>
        
        `;

        carouselCont.appendChild(cardWrapper);
    };


window.leftArrow = ()=>{
    console.log("left");
    carouselCont.scrollLeft -= 300;
}

window.rightArrow = ()=>{
    console.log("right");
    carouselCont.scrollLeft += 300;

}

window.heartClick = (id) => {
    currHeart = document.getElementById(id);
    console.log("wot", localStorage.getItem(id));
    if(localStorage.getItem(id) === "false"){
        currHeart.innerHTML = `<i class="fa-solid fa-heart"></i>`;
        localStorage.setItem(id, "true");
    }else{
        currHeart.innerHTML = `<i class="fa-regular fa-heart"></i>`;
        localStorage.setItem(id, "false");
    }
    
}
    
}


init();
})();