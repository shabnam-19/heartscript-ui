const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8080";

async function post(path, body, fallbackMessage) {

    const response = await fetch(`${API_BASE_URL}/api/v1/payments${path}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(error?.message || fallbackMessage);
    }

    return response.json();
}

export function createPaymentOrder(letterId) {
    return post(
        "/create-order",
        { letterId },
        "Unable to create payment order"
    );
}

// Returns the full, unlocked letter
export function verifyPayment(payment) {
    return post("/verify", payment, "Payment verification failed");
}
