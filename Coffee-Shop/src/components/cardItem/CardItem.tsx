import { useEffect, useState } from "react";
import Button from "../button/Button";
import { getProduct } from "../../services/api";
import { IProduct } from "../../types/server";
import { useShoppingCardContext } from "../../context/ShoppingCardContext";
import { Link } from "react-router-dom";

interface ICardItem {
    id: number;
    Qty: number;
    price: number;
}

function CardItem({ id, Qty, price }: ICardItem) {
    const [product, setProduct] = useState<IProduct>();

    const { handleDecreaseProductQty, handleIncreaseProductQty, handleRemoveProduct } =
        useShoppingCardContext();

    useEffect(() => {
        getProduct(id).then((data) => {
            setProduct(data);
        });
    }, []);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div className="flex flex-row-reverse mt-4 border-b pb-2">
            <Link to={`/product/${id}`}>
                <img className="rounded w-28" src={product.image} alt="" />
            </Link>
            <div className="mr-4">
                <h1 className="text-right">{product.title}</h1>
                <div className="mt-2">
                    <Button
                        onClick={() => handleRemoveProduct(id)}
                        className="mr-2"
                        variant="danger"
                    >
                        Remove
                    </Button>
                    <Button
                        onClick={() => handleIncreaseProductQty(id, price)}
                        variant="primary"
                    >
                        +
                    </Button>
                    <span className="mx-2">{Qty}</span>
                    <Button
                        onClick={() => handleDecreaseProductQty(id)}
                        variant="primary"
                    >
                        -
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default CardItem;