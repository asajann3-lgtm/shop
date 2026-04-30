import { useEffect, useState } from "react"
import Card from "../components/Card";



export default function Shop() {
    const [products, setProducts] = useState([])

useEffect(() => {
    fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then(res => setProducts(res.products));
})
    return (
        <>
            <h1>Shopik</h1>
            <div className=" flex flex-wrap justify-center gap-6">
                {products.map((e)=><Card key={e.id} title={e.title} imgUrl={e.images[0]} id={e.id} price={e.price} />)}
            </div>
        </>

    )
}