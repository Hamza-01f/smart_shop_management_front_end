function Card(props){
    return(
        <div>
             <h1>products list</h1>
            {
        
                props.products.map((p) =>(
                    <div key={p.id} className="card">
                            <img src="https://via.placeholder.com/150"></img>
                            <p>{p.name}</p>
                            <p>{p.price}</p>
                            <p>{p.quantity}</p>
                            <p>{p.isActive ? "Active" : "Inactive"}</p>
                            <hr></hr>
                    </div>
                    
                ))
            }
        </div>
    )
}

Card.defaultProps = {
    products : [
        {
            id: 0,
            name: "default product name",
            price: 0,
            quantity: 0,
            isActive: false
        }
    ]
}
export default Card;