import { useSelector, useDispatch } from 'react-redux';

import { openModal } from '../features/modal/modalSlice';
import CartItem from './CartItem';

const CartContainer = () => {
    const { cartItems, total, amount } = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    return (
        <section className='cart'>
            {/* cart header */}
            <header>
                <h2>your bag</h2>
            </header>

            {/* cart items */}
            <div>
                {cartItems.map((item) => {
                    return <CartItem key={item.id} {...item} />;
                })}
            </div>

            {/* cart footer */}
            <footer>
                <hr />
                <div className='cart-total'>
                    <h4>
                        total <span>${total}</span>
                    </h4>
                </div>
                <button
                    className='btn clear-btn'
                    onClick={() => {
                        dispatch(openModal());
                    }}
                >
                    clear cart
                </button>
            </footer>
        </section>
    );
};

export default CartContainer;