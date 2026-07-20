import { createContext,useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products.js";

export const CartContext = createContext({
    items: [],
    addItem: (item) => {},
    updateItemQuantity: () => {},

});

function shoppingCartReducer(state, action) {

    if (action.type === 'ADD_ITEM') {
            const updatedItems = [...state.items];
        
            const existingCartItemIndex = updatedItems.findIndex(
                (cartItem) => cartItem.id === action.payload
            );
            const existingCartItem = updatedItems[existingCartItemIndex];
        
            if (existingCartItem) {
                const updatedItem = {
                ...existingCartItem,
                quantity: existingCartItem.quantity + 1,
                };
                updatedItems[existingCartItemIndex] = updatedItem;
            } else {
                const product = DUMMY_PRODUCTS.find((product) => product.id === action.payload);
                updatedItems.push({
                id: action.payload,
                name: product.title,
                price: product.price,
                quantity: 1,
                });
            }
        
            return {
                ...state, // no need to spread state here since we only have items in state, but it's a good practice to do so in case we add more properties to the state in the future    
                items: updatedItems,
            };

    }

    if (action.type === 'UPDATE_ITEM_QUANTITY') {
            const updatedItems = [...state.items];
            const updatedItemIndex = updatedItems.findIndex(
                (item) => item.id === action.payload.productId
            );
        
            const updatedItem = {
                ...updatedItems[updatedItemIndex],
            };
        
            updatedItem.quantity += action.payload.amount;
        
            if (updatedItem.quantity <= 0) {
                updatedItems.splice(updatedItemIndex, 1);
            } else {
                updatedItems[updatedItemIndex] = updatedItem;
            }
        
            return {
                ...state, // no need to spread state here since we only have items in state, but it's a good practice to do so in case we add more properties to the state in the future
                items: updatedItems,
            };
    }
        return state;
}

export default function CartContextProvider({children}) {

    const [shoppingCartState, shoppingCartDispatch] = useReducer(shoppingCartReducer, {
        items: [],
    });

    
      function handleAddItemToCart(id) {

        shoppingCartDispatch({ 
            type: 'ADD_ITEM', 
            payload: id
         });
      }
    
      function handleUpdateCartItemQuantity(productId, amount) {

            shoppingCartDispatch({
                type: 'UPDATE_ITEM_QUANTITY',
                payload: { 
                    productId, amount }
            });
      }
    
      const ctxvalue = {
        items: shoppingCartState.items,
        addItem: handleAddItemToCart,
        updateItemQuantity: handleUpdateCartItemQuantity,
      };
    
return (
    <CartContext.Provider value={ctxvalue}>
        {children}
    </CartContext.Provider>
)
}