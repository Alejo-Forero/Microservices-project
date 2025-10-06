// MongoDB initialization script
db = db.getSiblingDB('orderdb');

// Create orders collection with schema validation
db.createCollection('orders', {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['customerID', 'orderID', 'status'],
            properties: {
                customerID: {
                    bsonType: 'string',
                    description: 'Customer ID must be a string'
                },
                orderID: {
                    bsonType: 'string',
                    description: 'Order ID must be a string'
                },
                status: {
                    enum: ['Received', 'In progress', 'Sended'],
                    description: 'Status must be one of the enum values'
                },
                createdAt: {
                    bsonType: 'date'
                },
                updatedAt: {
                    bsonType: 'date'
                }
            }
        }
    }
});

// Create indexes
db.orders.createIndex({ customerID: 1 });
db.orders.createIndex({ orderID: 1 }, { unique: true });
db.orders.createIndex({ status: 1 });
db.orders.createIndex({ createdAt: -1 });

// Insert sample data (optional)
db.orders.insertMany([
    {
        customerID: '1234567890',
        orderID: 'ORD-001',
        status: 'Received',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        customerID: '1234567890',
        orderID: 'ORD-002',
        status: 'In progress',
        createdAt: new Date(),
        updatedAt: new Date()
    }
]);