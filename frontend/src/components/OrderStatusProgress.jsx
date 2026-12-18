import '../orders.css'

// The steps of an order, in order. CANCELLED is not a step: it is shown on its own.
const STEPS = ['PLACED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED']

// Shows how far an order has come, e.g. PLACED -> PREPARING -> (out for delivery) -> (delivered).
// Steps that are done are highlighted; the current step is bold.
function OrderStatusProgress({ status }) {
  if (status === 'CANCELLED') {
    return <p className="status-cancelled">This order was cancelled.</p>
  }

  const currentIndex = STEPS.indexOf(status)

  return (
    <ol className="progress">
      {STEPS.map((step, index) => {
        // e.g. "progress-step done current" for the step the order is on now
        let className = 'progress-step'
        if (index <= currentIndex) className += ' done'
        if (index === currentIndex) className += ' current'
        return (
          <li key={step} className={className}>
            {step.replaceAll('_', ' ')}
          </li>
        )
      })}
    </ol>
  )
}

export default OrderStatusProgress
