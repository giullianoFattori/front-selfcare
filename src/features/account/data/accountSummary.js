export const accountSummary = {
    identity: {
        fullName: 'Maria Oliveira',
        email: {
            address: 'maria.oliveira@example.com',
            verified: true
        },
        phoneNumber: '+55 (11) 91234-5678'
    },
    security: {
        recoveryEmail: 'maria.oliv.recovery@example.com',
        recoveryPhone: '+55 (21) 99876-5432',
        lastLogin: {
            at: '2025-01-15T12:45:00Z',
            device: 'Chrome em MacBook Air',
            location: 'Sao Paulo, Brasil'
        }
    },
    billing: {
        planName: 'Plano Premium',
        nextChargeDate: '2025-02-15T12:00:00Z',
        nextChargeAmount: 'R$ 39,90',
        paymentMethod: {
            brand: 'Visa',
            lastFour: '4242'
        },
        status: 'active'
    },
    notifications: {
        importantEmails: true
    }
};
