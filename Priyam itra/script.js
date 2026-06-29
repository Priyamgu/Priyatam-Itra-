function buy(product){

let number="919369626278";   // Replace with your WhatsApp Number

let message=`Hello Priyatam Itra 🌸

I want to buy:

${product}

Please share price and availability.`;

let url=`https://wa.me/${number}?text=${encodeURIComponent(message)}`;

window.open(url,"_blank");

}