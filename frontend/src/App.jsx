import React, { useState } from "react";

export default function App() {

const [transactions, setTransactions] = useState([
{ id: 1, merchant: "Aman Tea Stall", amount: 15, category: "Food", icon: "☕" },
{ id: 2, merchant: "Uber India", amount: 120, category: "Transport", icon: "🚗" }
]);

// Balance state
const [balance, setBalance] = useState(12450);

// Prediction state
const [prediction, setPrediction] = useState(0);


// Payment function
const simulatePayment = async (name, amount) => {

try {

const res = await fetch("https://smartspend-api-l7bn.onrender.com/api/webhook/upi", {

method: "POST",

headers: { "Content-Type": "application/json" },

body: JSON.stringify({ vpa: name, amount })

});

const data = await res.json();


// Create new transaction
const newTx = {

id: Date.now(),

merchant: name,

amount,

category: data.enriched_data.category,

icon: data.enriched_data.icon

};


// Update transaction list
setTransactions(prev => [newTx, ...prev]);


// Reduce balance
setBalance(prev => Math.max(prev - amount, 0));


// Update prediction
setPrediction(data.prediction);


} catch (error) {

console.log("Backend error", error);

}

};


return (

<div className="container">


<h1>SmartSpend</h1>
<p className="demo-note">
⚠️ Prototype Demo: Predictions are based on simulated transaction data and simplified models. Not actual financial advice.
</p>

<p className="subtitle">
AI Powered Finance Assistant
</p>



{/* BALANCE */}

<div className="balance">

<p>Available Balance</p>

<h2>₹{balance}</h2>

<span>
AI predicts ₹{prediction} savings this month
</span>

</div>



{/* QUICK ACTIONS */}

<h3>Quick Actions</h3>

<div className="actions">

<button onClick={() => simulatePayment("McDonalds",450)}>
🍔 Food
</button>


<button onClick={() => simulatePayment("Uber",120)}>
🚗 Transport
</button>


<button onClick={() => simulatePayment("Amazon",999)}>
🛒 Shopping
</button>


<button onClick={() => simulatePayment("Airtel",299)}>
📱 Recharge
</button>

</div>



{/* TRANSACTIONS */}

<h3>Recent Transactions</h3>


{transactions.map(tx => (

<div key={tx.id} className="card">


<div>

<span style={{fontSize:"22px"}}>
{tx.icon}
</span>


<strong>
{tx.merchant}
</strong>


<p>
{tx.category}
</p>


</div>


<div className="amount">

-₹{tx.amount}

</div>


</div>

))}



</div>

);

}
