import CardItem from "../../components/cardItem/CardItem";
import Container from "../../components/container/Container";
import { useShoppingCardContext } from "../../context/ShoppingCardContext";

function Card() {
    const { cardItems, totalAmount } = useShoppingCardContext();

    return (
        <div>
            <Container>
                <div className="">
                    {cardItems.map(item => (
                        <CardItem key={item.id} {...item} />
                    ))}
                </div>
                <div className="bg-gray-200 rounded p-6 w-25">
                    <p className="text-right">Total Amount: {totalAmount} $</p>
                </div>
            </Container>
        </div>
    );
}

export default Card;