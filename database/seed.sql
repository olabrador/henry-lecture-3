-- Seed data for payment platform
-- This script populates the database with test data

\c payment_platform;

-- Clear existing data (for development/testing only)
TRUNCATE TABLE notifications, transactions, payments, users CASCADE;

-- Insert test users
-- Note: Passwords are hashed versions of 'password123'
INSERT INTO users (id, email, password, first_name, last_name, balance) VALUES
('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 'john.doe@example.com', '$2a$10$rXVCJKJR3KjJKJPJPJPJP.FhRQr3kJPJPJPJPJPJPJPJPJPJPJPJP', 'John', 'Doe', 5000.00),
('b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 'jane.smith@example.com', '$2a$10$rXVCJKJR3KjJKJPJPJPJP.FhRQr3kJPJPJPJPJPJPJPJPJPJPJPJP', 'Jane', 'Smith', 7500.50),
('c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 'mike.johnson@example.com', '$2a$10$rXVCJKJR3KjJKJPJPJPJP.FhRQr3kJPJPJPJPJPJPJPJPJPJPJPJP', 'Mike', 'Johnson', 3200.75),
('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'sarah.williams@example.com', '$2a$10$rXVCJKJR3KjJKJPJPJPJP.FhRQr3kJPJPJPJPJPJPJPJPJPJPJPJP', 'Sarah', 'Williams', 10000.00),
('e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'david.brown@example.com', '$2a$10$rXVCJKJR3KjJKJPJPJPJP.FhRQr3kJPJPJPJPJPJPJPJPJPJPJPJP', 'David', 'Brown', 1500.25);

-- Insert test payments
INSERT INTO payments (id, user_id, amount, currency, payment_method, status, description, created_at) VALUES
-- John Doe's payments
('11111111-1111-1111-1111-111111111111', 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 150.00, 'USD', 'credit_card', 'completed', 'Product purchase', NOW() - INTERVAL '5 days'),
('11111111-1111-1111-1111-111111111112', 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 75.50, 'USD', 'paypal', 'completed', 'Subscription renewal', NOW() - INTERVAL '3 days'),
('11111111-1111-1111-1111-111111111113', 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 299.99, 'USD', 'credit_card', 'completed', 'Premium service', NOW() - INTERVAL '1 day'),
('11111111-1111-1111-1111-111111111114', 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 50.00, 'USD', 'debit_card', 'failed', 'Gift card purchase', NOW() - INTERVAL '2 hours'),

-- Jane Smith's payments
('22222222-2222-2222-2222-222222222221', 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 500.00, 'USD', 'bank_transfer', 'completed', 'Large purchase', NOW() - INTERVAL '10 days'),
('22222222-2222-2222-2222-222222222222', 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 125.75, 'EUR', 'credit_card', 'completed', 'International order', NOW() - INTERVAL '7 days'),
('22222222-2222-2222-2222-222222222223', 'b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 89.99, 'USD', 'paypal', 'completed', 'Monthly subscription', NOW() - INTERVAL '4 days'),

-- Mike Johnson's payments
('33333333-3333-3333-3333-333333333331', 'c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 200.00, 'USD', 'credit_card', 'completed', 'Service payment', NOW() - INTERVAL '8 days'),
('33333333-3333-3333-3333-333333333332', 'c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 45.00, 'USD', 'debit_card', 'completed', 'Quick purchase', NOW() - INTERVAL '2 days'),
('33333333-3333-3333-3333-333333333333', 'c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 150.00, 'USD', 'credit_card', 'pending', 'Pending transaction', NOW() - INTERVAL '1 hour'),

-- Sarah Williams' payments
('44444444-4444-4444-4444-444444444441', 'd4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 1000.00, 'USD', 'bank_transfer', 'completed', 'Major purchase', NOW() - INTERVAL '15 days'),
('44444444-4444-4444-4444-444444444442', 'd4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 350.00, 'USD', 'crypto', 'completed', 'Crypto payment', NOW() - INTERVAL '6 days'),
('44444444-4444-4444-4444-444444444443', 'd4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 99.99, 'GBP', 'credit_card', 'completed', 'UK purchase', NOW() - INTERVAL '3 days'),

-- David Brown's payments
('55555555-5555-5555-5555-555555555551', 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 75.00, 'USD', 'paypal', 'completed', 'Digital product', NOW() - INTERVAL '12 days'),
('55555555-5555-5555-5555-555555555552', 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 120.50, 'USD', 'credit_card', 'failed', 'Failed payment attempt', NOW() - INTERVAL '5 days'),
('55555555-5555-5555-5555-555555555553', 'e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 250.00, 'USD', 'debit_card', 'completed', 'Service subscription', NOW() - INTERVAL '1 day');

-- Insert corresponding transactions
INSERT INTO transactions (id, payment_id, user_id, amount, currency, type, status, created_at)
SELECT 
    uuid_generate_v4(),
    id,
    user_id,
    amount,
    currency,
    'payment',
    status,
    created_at
FROM payments;

-- Insert test notifications
INSERT INTO notifications (user_id, type, message, metadata, is_read, created_at) VALUES
-- John Doe's notifications
('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 'payment', 'Payment of 150.00 USD completed', '{"paymentId": "11111111-1111-1111-1111-111111111111"}', true, NOW() - INTERVAL '5 days'),
('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 'payment', 'Payment of 75.50 USD completed', '{"paymentId": "11111111-1111-1111-1111-111111111112"}', true, NOW() - INTERVAL '3 days'),
('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 'payment', 'Payment of 299.99 USD completed', '{"paymentId": "11111111-1111-1111-1111-111111111113"}', false, NOW() - INTERVAL '1 day'),
('a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d', 'payment', 'Payment of 50.00 USD failed', '{"paymentId": "11111111-1111-1111-1111-111111111114"}', false, NOW() - INTERVAL '2 hours'),

-- Jane Smith's notifications
('b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 'payment', 'Payment of 500.00 USD completed', '{"paymentId": "22222222-2222-2222-2222-222222222221"}', true, NOW() - INTERVAL '10 days'),
('b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 'payment', 'Payment of 125.75 EUR completed', '{"paymentId": "22222222-2222-2222-2222-222222222222"}', true, NOW() - INTERVAL '7 days'),
('b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 'payment', 'Payment of 89.99 USD completed', '{"paymentId": "22222222-2222-2222-2222-222222222223"}', false, NOW() - INTERVAL '4 days'),
('b2c3d4e5-f6a7-4b8c-9d0e-1f2a3b4c5d6e', 'system', 'Your monthly statement is ready', '{"type": "statement"}', false, NOW() - INTERVAL '2 days'),

-- Mike Johnson's notifications
('c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 'payment', 'Payment of 200.00 USD completed', '{"paymentId": "33333333-3333-3333-3333-333333333331"}', true, NOW() - INTERVAL '8 days'),
('c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 'payment', 'Payment of 45.00 USD completed', '{"paymentId": "33333333-3333-3333-3333-333333333332"}', false, NOW() - INTERVAL '2 days'),
('c3d4e5f6-a7b8-4c9d-0e1f-2a3b4c5d6e7f', 'payment', 'Payment of 150.00 USD pending', '{"paymentId": "33333333-3333-3333-3333-333333333333"}', false, NOW() - INTERVAL '1 hour'),

-- Sarah Williams' notifications
('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'payment', 'Payment of 1000.00 USD completed', '{"paymentId": "44444444-4444-4444-4444-444444444441"}', true, NOW() - INTERVAL '15 days'),
('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'payment', 'Payment of 350.00 USD completed', '{"paymentId": "44444444-4444-4444-4444-444444444442"}', true, NOW() - INTERVAL '6 days'),
('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'security', 'New login detected from unknown device', '{"device": "Chrome on MacOS"}', false, NOW() - INTERVAL '4 days'),
('d4e5f6a7-b8c9-4d0e-1f2a-3b4c5d6e7f8a', 'payment', 'Payment of 99.99 GBP completed', '{"paymentId": "44444444-4444-4444-4444-444444444443"}', false, NOW() - INTERVAL '3 days'),

-- David Brown's notifications
('e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'payment', 'Payment of 75.00 USD completed', '{"paymentId": "55555555-5555-5555-5555-555555555551"}', true, NOW() - INTERVAL '12 days'),
('e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'payment', 'Payment of 120.50 USD failed', '{"paymentId": "55555555-5555-5555-5555-555555555552"}', true, NOW() - INTERVAL '5 days'),
('e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'payment', 'Payment of 250.00 USD completed', '{"paymentId": "55555555-5555-5555-5555-555555555553"}', false, NOW() - INTERVAL '1 day'),
('e5f6a7b8-c9d0-4e1f-2a3b-4c5d6e7f8a9b', 'info', 'New features available in your dashboard', '{"feature": "analytics"}', false, NOW() - INTERVAL '6 hours');

-- Display summary statistics
SELECT 
    'Users' as table_name, 
    COUNT(*) as record_count 
FROM users
UNION ALL
SELECT 
    'Payments', 
    COUNT(*) 
FROM payments
UNION ALL
SELECT 
    'Transactions', 
    COUNT(*) 
FROM transactions
UNION ALL
SELECT 
    'Notifications', 
    COUNT(*) 
FROM notifications;

-- Display payment status summary
SELECT 
    status,
    COUNT(*) as count,
    SUM(amount) as total_amount,
    AVG(amount) as avg_amount
FROM payments
GROUP BY status
ORDER BY count DESC;

