export default function MenuCategory({ category, items }) {

    return (
        <div className="col-md-4">

            <div className="card h-100">

                <div className="card-header restaurant-navbar text-capitalize">
                    {category}
                </div>

                <ul className="list-group list-group-flush">

                    {items.map(item => (
                        <li className="list-group-item" key={item.id}>
                            {item.name}
                        </li>
                    ))}

                    {items.length === 0 && (
                        <li className="list-group-item">
                            Não existem pratos nesta categoria.
                        </li>
                    )}

                </ul>

            </div>

        </div>
    );
}