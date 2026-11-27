
import orders from "../orders";

export default function Orders() {
  const dueMonday = orders.filter(
    (order) => order.due === "Monday"
  ).length;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Tailor Orders</h1>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: "1px solid green",
            padding: "15px",
            marginBottom: "12px",
            borderRadius: "8px",
          }}
        >
          <h2>Order {order.id}</h2>
          <p>Customer: {order.customer}</p>
          <p>Dress: {order.dress}</p>
          <p>Price: Rs. {order.price}</p>
          <p>Due: {order.due}</p>
        </div>
      ))}

      <h3>Due Monday: {dueMonday}</h3>
    </div>
  );
}
