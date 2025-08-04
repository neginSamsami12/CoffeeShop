import Container from '../../components/container/Container';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Button from '../../components/button/Button';
import { getProduct } from '../../services/api';
import { IProduct } from '../../types/server';
import { useShoppingCardContext } from '../../context/ShoppingCardContext';

function Product() {
    const params = useParams<{ id: string }>();
    const [product, setProduct] = useState<IProduct>();

    const {
        handleIncreaseProductQty,
        handleDecreaseProductQty,
        cardItems,
        getProductQty,
        handleRemoveProduct,
    } = useShoppingCardContext();

    useEffect(() => {
        getProduct(params.id as string).then((data) => {
            setProduct(data);
        });
    }, []);

    console.log(cardItems);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Container>
                <div className="h-96 shadow mt-16 grid grid-cols-11">
                    <div className="bg-gray-100 col-span-8 p-4">
                        <h1 className="font-bold">{product.title}</h1>
                        <div>
                            <p className="font-bold">price: {product.price}</p>
                            <p className="text-gray-700">{product.description}</p>
                        </div>
                    </div>
                    <div className="bg-red-100 col-span-3 p-4">
                        <img className="rounded" src={product.image} alt="" />

                        {getProductQty(parseInt(params.id as string)) === 0 ? (
                            <Button
                                className="mt-2 w-full !p-3"
                                variant="secondary"
                                onClick={() =>
                                    handleIncreaseProductQty(
                                        parseInt(params.id as string),
                                        product.price
                                    )
                                }
                            >
                                Add to Card
                            </Button>
                        ) : (
                            <>
                                <div className="grid grid-cols-3">
                                    <Button
                                        className="mt-2 w-full"
                                        variant="secondary"
                                        onClick={() =>
                                            handleIncreaseProductQty(
                                                parseInt(params.id as string),
                                                product.price
                                            )
                                        }
                                    >
                                        +
                                    </Button>
                                    <span className="flex justify-center items-center">
                                        {getProductQty(parseInt(params.id as string))}
                                    </span>
                                    <Button
                                        className="mt-2 w-full"
                                        variant="secondary"
                                        onClick={() =>
                                            handleDecreaseProductQty(parseInt(params.id as string))
                                        }
                                    >
                                        -
                                    </Button>
                                </div>
                                <Button
                                    className="mt-2 w-full !p-3"
                                    variant="danger"
                                    onClick={() =>
                                        handleRemoveProduct(parseInt(params.id as string))
                                    }
                                >
                                    Remove
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default Product;