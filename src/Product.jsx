import Card from "./Card";

function Product(){
    const products = [{
        id: 1,
        name: "laptop",
        price: 444,
        quantity: 4,
        isActive: true
    },
    {
        id: 2,
        name: "phone",
        price: 366,
        quantity: 54,
        isActive: false    
    }] 

    products.sort((a,b) => b.price - a.price);
    const filteredProducts = products.filter(p => p.isActive)
    return(
       <Card products = {filteredProducts}/>
    )
}

export default Product;