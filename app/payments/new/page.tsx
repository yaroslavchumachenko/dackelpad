import {addPayment} from "@/app/payments/new/actions";


export default function NewPaymentPage(){
    return <form action={addPayment}>
        <label>Введите сумму</label>
        <input name={"amount"} type="number" min={1} required />
        <label>Введите дату </label>
        <input name={"paid_at"} type="date" required/>
        <button> Save </button>
    </form>
}