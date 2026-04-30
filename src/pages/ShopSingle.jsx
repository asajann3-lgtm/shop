import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ShopSingle(){
    const {id} = useParams();
    const [data,setData] = useState(null);
    const [scaledImg, setScaledImg] = useState(null);
    useEffect(()=>{
        fetch(`https://dummyjson.com/products/${id}`)
.then((res) => res.json())
.then((res) => {
    setData(res);
    setScaledImg(res.images[0]);
});
    },[]) 

    
if (!data) {
    return "Loading ...";
}

return (
    <div className="max-w-360 mx-auto p-20">
        <h1 className="text-6xl">{data.title}</h1>
        <div className="flex">
            <div className="flex items-center">
                <img className="w-110" src={scaledImg} alt="" />
                <div className="flex flex-col gap-6">
                    {data.images.map((e)=>{
                        return <img className=" w-20 h-20"  onClick={()=>setScaledImg(e)} src={e} key={e} alt="" />
                    })}
                </div>
            </div>
        </div>
        
    </div>
)
}