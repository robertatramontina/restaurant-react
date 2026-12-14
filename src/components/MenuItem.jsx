export default function MenuItem({ item, quantity, onIncrease, onDecrease }) {

    return (
        <li className="list-group-item d-flex justify-content-between align-items-center">

            <span>{item.name}</span>

            <div className="d-flex align-items-center gap-3">

                <button
                    type="button"
                    className="btn restaurant-button btn-sm"
                    onClick={() => onDecrease(item)}
                    disabled={quantity === 0}
                >
                    −
                </button>

                <span>{quantity}</span>

                <button
                    type="button"
                    className="btn restaurant-button btn-sm"
                    onClick={() => onIncrease(item)}
                >
                    +
                </button>

            </div>

        </li>
    );
}