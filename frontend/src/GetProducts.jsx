function GetProducts(){
    const[products,setProducts]=usestate([])
    useEffect(()=>{
        fetch('https://localhost:3000/products')
            .then(response => response.json())
            .then(data=> setProducts(data))
            .catch(error =>console.error('Error fetching Products:',error));
},[]);

return(
    <div className="products-container">
        {products.map((products) =>(
            <div key={product._id}>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <p>₹{product.price}</p>
            </div>
        ))}
    </div>
)