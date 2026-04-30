import { Link } from "react-router-dom"


function Card({imgUrl, title, price,id}) {
  return (
    <Link to={`/shop/${id}`} className='w-80 p-6 rounded-2xl shadow-2xl'>
        <img src={imgUrl} alt={title} className='h-50 object-contain' />
        <h1>{title}</h1>
        <span>{price}$</span>
      
    </Link>
  )
}

export default Card
