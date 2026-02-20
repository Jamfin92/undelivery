export function OrderPreparing() {
  return (
    <div className="order-preparing">
      <div className="order-preparing__content">
        <div className="order-preparing__icon">🍔</div>
        <p className="order-preparing__text">Preparing your order...</p>
        <div className="order-preparing__dots">
          <span className="order-preparing__dot" />
          <span className="order-preparing__dot" />
          <span className="order-preparing__dot" />
        </div>
      </div>
    </div>
  );
}
