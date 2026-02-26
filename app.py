from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)


# Database config
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///smartspend.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)



# Transaction model
class Transaction(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    vpa = db.Column(db.String(100))

    amount = db.Column(db.Float)

    category = db.Column(db.String(50))

    timestamp = db.Column(db.DateTime, default=datetime.utcnow)




# Category logic
def get_ate_category(vpa_name):

    vpa = vpa_name.lower()


    if "mcdonalds" in vpa:
        return "Food & Dining", "🍔"


    elif "uber" in vpa:
        return "Transport", "🚗"


    elif "amazon" in vpa:
        return "Shopping", "🛒"


    elif "airtel" in vpa:
        return "Bills", "📱"


    return "Personal Spend", "💰"




# Prediction logic
def predict_monthly_savings():

    transactions = Transaction.query.all()


    total_spend = sum(tx.amount for tx in transactions)


    if total_spend == 0:
        return 0


    savings = total_spend * 0.15


    return round(savings,2)




# API route
@app.route('/api/webhook/upi', methods=['POST'])
def handle_upi_trigger():


    data = request.json


    vpa = data.get('vpa')


    amount = float(data.get('amount'))



    category, icon = get_ate_category(vpa)



    new_tx = Transaction(

        vpa=vpa,

        amount=amount,

        category=category

    )


    db.session.add(new_tx)


    db.session.commit()



    prediction = predict_monthly_savings()



    return jsonify({

        "enriched_data": {

            "category": category,

            "icon": icon,

            "nudge":

            f"AI predicts ₹{prediction} savings this month"

        },


        "prediction": prediction

    })

# Start server
import os

if __name__ == '__main__':

    with app.app_context():
        db.create_all()
        print("Database ready")

    port = int(os.environ.get("PORT", 5000))

    app.run(host="0.0.0.0", port=port)


