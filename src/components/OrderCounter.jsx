export default function OrderCounter({ title, count }) {

    return (
        <div className="col-md-4">
            <div className="card text-center p-3">
                <h2>{count}</h2>
                <p className="mb-0">{title}</p>
            </div>
        </div>
    );
}