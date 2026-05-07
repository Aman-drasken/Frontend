// Connection Test Utility
// Use this to test if frontend can reach backend

export const testConnection = {
  // Test basic connectivity
  async testBackendReachable() {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
      const response = await fetch(`${baseUrl}/`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });
      
      return {
        status: 'success',
        baseUrl,
        responseStatus: response.status,
        message: '✅ Backend is reachable',
      };
    } catch (error) {
      return {
        status: 'error',
        message: '❌ Cannot reach backend',
        error: error instanceof Error ? error.message : String(error),
      };
    }
  },

  // Test API key/token configuration
  async testAuthentication() {
    try {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      
      if (!token) {
        return {
          status: 'no-token',
          message: '⚠️  No authentication token found (expected if not logged in)',
        };
      }

      return {
        status: 'success',
        hasToken: true,
        tokenLength: token.length,
        message: '✅ Token is stored in localStorage',
      };
    } catch (error) {
      return {
        status: 'error',
        message: '❌ Cannot access token storage',
        error: error instanceof Error ? error.message : String(error),
      };
    }
  },

  // Test specific endpoint
  async testEndpoint(endpoint: string) {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${baseUrl}${endpoint}`, {
        method: 'GET',
        headers,
      });

      const data = await response.json().catch(() => null);

      return {
        status: response.ok ? 'success' : 'error',
        endpoint,
        responseStatus: response.status,
        hasData: !!data,
        data: data ? (Array.isArray(data) ? `[${data.length} items]` : Object.keys(data).join(', ')) : 'No data',
        message: response.ok ? `✅ Endpoint accessible: ${endpoint}` : `❌ Endpoint error: ${response.status}`,
      };
    } catch (error) {
      return {
        status: 'error',
        endpoint,
        message: `❌ Cannot reach endpoint: ${endpoint}`,
        error: error instanceof Error ? error.message : String(error),
      };
    }
  },

  // Test all critical endpoints
  async testAllEndpoints() {
    const endpoints = [
      '/service',
      '/category',
      '/auth/profile', // This might fail without token, that's OK
    ];

    const results = [];
    for (const endpoint of endpoints) {
      const result = await this.testEndpoint(endpoint);
      results.push(result);
    }

    return results;
  },

  // Full diagnostic
  async runFullDiagnostic() {
    return {
      backendReachable: await this.testBackendReachable(),
      authentication: await this.testAuthentication(),
      endpoints: await this.testAllEndpoints(),
    };
  },
};
