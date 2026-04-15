import { useState } from "react";

function CheckoutForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    fullName: "",
    addressLine1: "",
    city: "",
    state: "",
    pincode: "",
  });

  function updateField(field, value) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const shippingAddress = [
      formData.fullName,
      formData.addressLine1,
      `${formData.city}, ${formData.state} ${formData.pincode}`,
    ]
      .filter(Boolean)
      .join(", ");

    onSubmit(shippingAddress);
  }

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h2>Shipping Address</h2>
      <input
        placeholder="Full name"
        required
        value={formData.fullName}
        onChange={(event) => updateField("fullName", event.target.value)}
      />
      <input
        placeholder="Address line"
        required
        value={formData.addressLine1}
        onChange={(event) => updateField("addressLine1", event.target.value)}
      />
      <input
        placeholder="City"
        required
        value={formData.city}
        onChange={(event) => updateField("city", event.target.value)}
      />
      <input
        placeholder="State"
        required
        value={formData.state}
        onChange={(event) => updateField("state", event.target.value)}
      />
      <input
        placeholder="Pincode"
        required
        value={formData.pincode}
        onChange={(event) => updateField("pincode", event.target.value)}
      />
      <button className="button button--accent" disabled={loading} type="submit">
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </form>
  );
}

export default CheckoutForm;
