import moongoose from 'mongoose';

const cartSchema = new moongoose.Schema({
    user: {
        type: moongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    Items : {
        type: [
            {
                product: {
                type: moongoose.Schema.Types.ObjectId,
                ref: 'Product'
            },
                quantity: {
                type: Number,
            
            }
        }
        ]
        

    }
})
