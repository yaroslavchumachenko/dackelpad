"use server"

export async function addPayment(formData: FormData){
    const amount = Number(formData.get("amount"));
    const paidAt = formData.get("paid_at");
    console.log(amount, paidAt);
}