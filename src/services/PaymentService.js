const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8080";

export async function createPaymentOrder() {

    const response = await fetch(
        `${API_BASE_URL}/api/v1/payments/create-order`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                productType: "AI_LETTER"
            })
        }
    );

    if (!response.ok) {

        const message =
            await response.text();

        throw new Error(
            message || "Unable to create payment order"
        );
    }

    return response.json();
}


export async function verifyPayment({
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature
}) {

    const response = await fetch(
        `${API_BASE_URL}/api/v1/payments/verify`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                razorpayOrderId,
                razorpayPaymentId,
                razorpaySignature
            })
        }
    );

    if (!response.ok) {

        const message =
            await response.text();

        throw new Error(
            message || "Payment verification failed"
        );
    }

    return response.json();
}