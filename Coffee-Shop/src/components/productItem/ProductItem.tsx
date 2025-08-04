import { IProduct } from "../../types/server"

type TProductItem = IProduct


function ProductItem({title, price, description, image}:TProductItem) {
    return (
        <div className="shadow border rounded pb-4">
            <img className="rounded-t" src={image} alt="" />
            <div className="flex justify-between px-4 mt-2">
                <h3 className="font-bold">{title}</h3>
                <span className="font-bold">{price}$</span>
            </div>

            <div className="px-4 mt-1">
                <p className="line-clamp-2 text-left text-gray-600">{description}</p>
            </div>
        </div>
    )
}

export default ProductItem