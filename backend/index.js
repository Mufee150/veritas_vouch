const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend static files from the sibling `public` folder
app.use(express.static(path.join(__dirname, '..', 'public')));

// In-memory storage
let recipients = [];
let distributions = [];
let donations = [];
let transactions = []; // For merchant verifications

// Routes

// Get all recipients
app.get('/recipients', (req, res) => {
    res.json(recipients);
});

// Register a new recipient
app.post('/recipients', (req, res) => {
    const { name, location, contact, biometricId } = req.body;
    if (!name || !location || !contact || !biometricId) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Enhanced focus on biometric data storage
    const recipient = {
        id: 'RCP-' + Date.now().toString(36).toUpperCase(),
        name,
        location,
        contact,
        biometricId, // Secure biometric identifier (simulated)
        biometricVerified: true, // In a real app, this would be verified by a biometric API
        registeredAt: new Date(),
        totalAidReceived: 0
    };

    recipients.push(recipient);
    res.json({ message: 'Recipient registered', recipient });
});

// Distribute aid
app.post('/distributions', (req, res) => {
    const { recipientId, aidType, quantity, agentName, aidName, totalValue } = req.body;
    if (!recipientId || !aidType || !quantity || !agentName) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const recipient = recipients.find(r => r.id === recipientId);
    if (!recipient) return res.status(404).json({ error: 'Recipient not found' });

    // Generate a secure transaction ID instead of NFT ID
    const transactionId = 'TXN-' + Date.now().toString(36).toUpperCase() + '-' + 
                          Math.random().toString(36).substr(2, 8).toUpperCase();
    
    const distribution = {
        id: 'DIST-' + Date.now().toString(36).toUpperCase(),
        recipientId,
        recipientName: recipient.name,
        aidType,
        aidName,
        quantity,
        totalValue,
        agentName,
        distributedAt: new Date(),
        transactionId: transactionId, // Secure transaction ID instead of NFT
        status: 'issued' // Track status of the voucher (issued, redeemed)
    };

    distributions.push(distribution);
    recipient.totalAidReceived += totalValue;

    res.json({ message: 'Aid distributed', distribution });
});

// Make donation
app.post('/donations', (req, res) => {
    const { donorName, amount, campaign } = req.body;
    if (!donorName || !amount || amount <= 0) {
        return res.status(400).json({ error: 'Valid donation required' });
    }

    const donation = {
        id: 'DON-' + Date.now().toString(36).toUpperCase(),
        donorName,
        amount,
        campaign,
        donatedAt: new Date()
    };

    donations.push(donation);
    res.json({ message: 'Donation received', donation });
});

// Get distributions (latest 10)
app.get('/distributions', (req, res) => {
    res.json(distributions.slice(-10).reverse());
});

// Transaction verification endpoint for merchants
app.post('/verify-transaction', (req, res) => {
    const { recipientId, biometricId, transactionId } = req.body;
    
    if (!recipientId || !biometricId || !transactionId) {
        return res.status(400).json({ error: 'Recipient ID, biometric ID, and transaction ID are required' });
    }

    // Verify recipient exists and biometric ID matches
    const recipient = recipients.find(r => r.id === recipientId && r.biometricId === biometricId);
    if (!recipient) {
        return res.status(404).json({ error: 'Invalid recipient or biometric ID' });
    }

    // Verify transaction exists and is not already redeemed
    const distribution = distributions.find(d => d.transactionId === transactionId && d.recipientId === recipientId);
    if (!distribution) {
        return res.status(404).json({ error: 'Invalid transaction ID' });
    }

    if (distribution.status === 'redeemed') {
        return res.status(400).json({ error: 'Transaction already redeemed' });
    }

    // Record the transaction verification
    const verification = {
        id: 'VRF-' + Date.now().toString(36).toUpperCase(),
        transactionId: distribution.transactionId,
        recipientId: recipient.id,
        recipientName: recipient.name,
        aidType: distribution.aidType,
        aidName: distribution.aidName,
        quantity: distribution.quantity,
        totalValue: distribution.totalValue,
        verifiedAt: new Date(),
        originalDonationId: distribution.id
    };

    // Update distribution status to redeemed
    distribution.status = 'redeemed';
    distribution.redeemedAt = new Date();
    
    // Add to transactions
    transactions.push(verification);

    res.json({ 
        message: 'Transaction verified successfully', 
        verification,
        proofOfImpact: {
            transactionId: verification.transactionId,
            recipientId: verification.recipientId,
            aidProvided: verification.aidName,
            value: verification.totalValue,
            verifiedAt: verification.verifiedAt
        }
    });
});

// Get proof of impact for a specific transaction
app.get('/proof-of-impact/:transactionId', (req, res) => {
    const { transactionId } = req.params;
    
    // Find the transaction verification
    const verification = transactions.find(t => t.transactionId === transactionId);
    if (!verification) {
        return res.status(404).json({ error: 'Transaction not found' });
    }

    // Find the original distribution
    const distribution = distributions.find(d => d.transactionId === transactionId);
    if (!distribution) {
        return res.status(404).json({ error: 'Distribution not found' });
    }

    // Create proof of impact receipt
    const proofOfImpact = {
        transactionId: verification.transactionId,
        recipientId: verification.recipientId,
        recipientName: verification.recipientName,
        aidProvided: verification.aidName,
        quantity: verification.quantity,
        value: verification.totalValue,
        distributedAt: distribution.distributedAt,
        verifiedAt: verification.verifiedAt,
        location: recipients.find(r => r.id === verification.recipientId)?.location || 'Unknown',
        impactStatement: `Your donation provided ${verification.quantity}x ${verification.aidName} to ${verification.recipientName} on ${new Date(verification.verifiedAt).toLocaleDateString()}.`
    };

    res.json({ proofOfImpact });
});

// Get statistics
app.get('/stats', (req, res) => {
    const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);
    const totalRecipients = recipients.length;
    const activeAids = distributions.length;
    const verifiedTransactions = transactions.length;
    const successRate = totalRecipients ? Math.round((verifiedTransactions / distributions.length) * 100) : 0;

    res.json({ totalDonations, totalRecipients, activeAids, verifiedTransactions, successRate });
});

// Fallback: serve index.html for GET requests (SPA support) without using path patterns
app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    const indexPath = path.join(__dirname, '..', 'public', 'index.html');
    res.sendFile(indexPath, (err) => {
        if (err) next(err);
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Backend running at http://localhost:${PORT}`);
});
