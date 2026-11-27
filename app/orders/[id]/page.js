
import orders from "../../orders";
import { notFound } from "next/navigation";
import StitchedButton from "../../StitchedButton";

export default async function OrderDetail({ params }) {
  const { id } = await params;

  console.log("Order page for", id);

  const order = orders.find(
    (item) => item.id === Number(id)
  );

  if (!order) {
    notFound();
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>Order {order.id}</h1>

      <p>Customer: {order.customer}</p>
      <p>Dress: {order.dress}</p>
      <p>Price: Rs. {order.price}</p>
      <p>Due: {order.due}</p>

      <StitchedButton />
    </div>
  );
}
