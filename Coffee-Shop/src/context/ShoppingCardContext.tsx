import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface ShoppingCardProvider {
    children: React.ReactNode;
}

interface CardItem {
    id: number;
    Qty: number;
    price: number;
}

interface ShoppingCardContext {
    cardItems: CardItem[];
    handleIncreaseProductQty: (id: number, price: number) => void;
    handleDecreaseProductQty: (id: number) => void;
    getProductQty: (id: number) => number;
    handleRemoveProduct: (id: number) => void;
    cardQty: number;
    totalAmount: number;
}

export const ShoppingCardContext = createContext({} as ShoppingCardContext);

export const useShoppingCardContext = () => {
    return useContext(ShoppingCardContext);
};

export function ShoppingCardProvider({ children }: ShoppingCardProvider) {
    const [cardItems, setCardItems] = useLocalStorage<CardItem[]>("cardItems", []);

    const handleIncreaseProductQty = (id: number, price: number) => {
        setCardItems(currentItems => {
            let selectedItem = currentItems.find(item => item.id === id);

            if (selectedItem == null) {
                return [...currentItems, { id: id, Qty: 1, price: price }];
            } else {
                return currentItems.map(item => {
                    if (item.id === id) {
                        return { ...item, Qty: item.Qty + 1 };
                    }
                    return item;
                });
            }
        });
    };

    const handleDecreaseProductQty = (id: number) => {
        setCardItems(currentItems => {
            let selectedItem = currentItems.find(item => item.id === id);

            if (selectedItem?.Qty === 1) {
                return currentItems.filter(item => item.id !== id);
            } else {
                return currentItems.map(item => {
                    if (item.id === id) {
                        return { ...item, Qty: item.Qty - 1 };
                    }
                    return item;
                });
            }
        });
    };

    const getProductQty = (id: number) => {
        return cardItems.find(item => item.id === id)?.Qty || 0;
    };

    const handleRemoveProduct = (id: number) => {
        setCardItems(currentItems => currentItems.filter(item => item.id !== id));
    };

    const cardQty = cardItems.reduce((totalQty, item) => totalQty + item.Qty, 0);

    const totalAmount = cardItems.reduce((total, item) => {
        const price = item.price || 0; 
        return total + (price * item.Qty);  //totalAmount
    }, 0);

    return (
        <ShoppingCardContext.Provider
            value={{
                cardItems,
                handleIncreaseProductQty,
                handleDecreaseProductQty,
                getProductQty,
                handleRemoveProduct,
                cardQty,
                totalAmount,
            }}
        >
            {children}
        </ShoppingCardContext.Provider>
    );
}