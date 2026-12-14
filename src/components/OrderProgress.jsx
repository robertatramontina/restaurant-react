export default function OrderProgress({ status }) {

    const stages = ["pendente", "em confecção", "entregue"];

    const currentStage = stages.indexOf(status);

    return (
        <div className="order-progress">

            {stages.map((stage, index) => (

                <div
                    key={stage}
                    className={`order-stage ${index <= currentStage ? "completed" : ""}`}
                >

                    <div className="stage-circle">
                        {index <= currentStage ? "✓" : index + 1}
                    </div>

                    <span className="text-capitalize">
                        {stage}
                    </span>

                </div>

            ))}

        </div>
    );
}