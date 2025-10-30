export interface AccountSummary {
  identity: {
    fullName: string;
    email: {
      address: string;
      verified: boolean;
    };
    phoneNumber?: string;
  };
  security: {
    recoveryEmail?: string;
    recoveryPhone?: string;
    lastLogin: {
      at: string;
      device: string;
      location?: string;
    };
  };
  billing: {
    planName: string;
    nextChargeDate: string;
    nextChargeAmount: string;
    paymentMethod: {
      brand: string;
      lastFour: string;
    };
    status: 'active' | 'payment_failed';
  };
  notifications: {
    importantEmails: boolean;
  };
}

export interface SecurityActivity {
  id: string;
  platform: string;
  browser: string;
  location: string;
  timestamp: string;
}

export interface SecuritySetting {
  id: string;
  title: string;
  description: string;
  status: 'enabled' | 'disabled';
}

export interface PreferenceSetting {
  id: string;
  title: string;
  description: string;
  value: string;
}
