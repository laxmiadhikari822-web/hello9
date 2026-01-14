import axios from "axios";

export const createOrder=async(req,res)=>{
    try{
        // const {id}=req.user 
        // const cart=cart.findOne({user:id})

var options = {

    'method': 'POST',
    'url': 'https://dev.khalti.com/api/v2/epayment/initiate/',
    'headers': {
    'Authorization': 'key ${process.env.LIVE_SECRET_KEY}',
    'Content-Type': 'application/json',
    },
    body: JSON.stringify({
    "return_url": "http://localhost:5173/payment/",
    "website_url": "https://localhost:5173/",
    "amount": "500 * 100",
    "purchase_order_id": "Order01",
    "purchase_order_name": "test",
    "customer_info": {
        "name": "Ram Bahadur",
        "email": "test@khalti.com",
        "phone": "9800000001"
    }
    })

};

  const result=await axios.post(options.url, options.body, options.headers)
  res.status(200).json({
    message:"Order created successfully",
    data:result
  })




    }catch(error){
        console.log("error occured",error.message);
        res.status(200).json({
            message:"error occured to create order",
            error:error.message
        })
    }   
}