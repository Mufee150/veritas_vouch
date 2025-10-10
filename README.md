# Veritas Vouch

Veritas Vouch is a transparent aid distribution platform with biometric identity verification. The application enables humanitarian organizations to efficiently register recipients, distribute aid, track donations, and provide proof-of-impact verification.

## Features

- **Biometric Recipient Registration** - Securely register aid recipients with biometric verification
- **Aid Distribution Management** - Distribute and track aid packages to registered recipients
- **Donation Tracking** - Record and monitor donations to specific campaigns
- **Merchant Verification** - Verify aid recipients' identities during aid redemption
- **Proof-of-Impact** - Generate transparent impact receipts for donors and stakeholders

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer)
- npm (included with Node.js)

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Mufee150/veritas_vouch.git
   cd veritas_vouch
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

### Running the Application

1. Start the backend server (from the backend directory):
   ```bash
   npm start
   ```
   The server will run at http://localhost:5000.

2. Open your browser and navigate to:
   ```
   http://localhost:5000
   ```

## API Endpoints

### Recipients

- `GET /recipients` - Get all registered recipients
- `POST /recipients` - Register a new recipient
  ```json
  {
    "name": "Recipient Name",
    "location": "Current Location",
    "contact": "Emergency Contact",
    "biometricId": "Biometric ID"
  }
  ```

### Aid Distribution

- `GET /distributions` - Get latest 10 distributions
- `POST /distributions` - Distribute aid
  ```json
  {
    "recipientId": "RCP-12345",
    "aidType": "food",
    "aidName": "Food Package",
    "quantity": 1,
    "totalValue": 25,
    "agentName": "Distribution Agent"
  }
  ```

### Donations

- `POST /donations` - Record a donation
  ```json
  {
    "donorName": "Donor Name",
    "amount": 100,
    "campaign": "General Relief Fund"
  }
  ```

### Verification

- `POST /verify-transaction` - Verify aid transaction
  ```json
  {
    "recipientId": "RCP-12345",
    "biometricId": "BIO-12345",
    "transactionId": "TXN-12345"
  }
  ```

- `GET /proof-of-impact/:transactionId` - Get proof of impact for a specific transaction

### Statistics

- `GET /stats` - Get system statistics
  - Returns: `totalDonations`, `totalRecipients`, `activeAids`, `verifiedTransactions`, `successRate`

## Data Storage

This application currently uses in-memory storage. Data will be reset when the server restarts. For production use, a persistent database should be implemented.

## License

ISC

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.