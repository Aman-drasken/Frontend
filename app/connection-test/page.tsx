'use client';

import { useState } from 'react';
import { testConnection } from '@/lib/api/test-connection';

export default function ConnectionTestPage() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runTests = async () => {
    setLoading(true);
    const diagnostic = await testConnection.runFullDiagnostic();
    setResults(diagnostic);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            🔍 Connection Test
          </h1>
          <p className="text-slate-600 mb-8">
            Verify your frontend is properly connected to the backend
          </p>

          <button
            onClick={runTests}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition-colors mb-8"
          >
            {loading ? '🔄 Testing...' : '▶️ Run Connection Tests'}
          </button>

          {results && (
            <div className="space-y-6">
              {/* Backend Reachability */}
              <div className="border rounded-lg p-6 bg-slate-50">
                <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  {results.backendReachable.status === 'success' ? '✅' : '❌'} Backend
                  Connectivity
                </h2>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Status:</strong>{' '}
                    <span
                      className={
                        results.backendReachable.status === 'success'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }
                    >
                      {results.backendReachable.status.toUpperCase()}
                    </span>
                  </p>
                  <p>
                    <strong>Base URL:</strong>{' '}
                    <code className="bg-gray-200 px-2 py-1 rounded">
                      {results.backendReachable.baseUrl}
                    </code>
                  </p>
                  <p>
                    <strong>Message:</strong> {results.backendReachable.message}
                  </p>
                  {results.backendReachable.error && (
                    <p className="text-red-600">
                      <strong>Error:</strong> {results.backendReachable.error}
                    </p>
                  )}
                </div>
              </div>

              {/* Authentication */}
              <div className="border rounded-lg p-6 bg-slate-50">
                <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center">
                  {results.authentication.hasToken ? '✅' : '⚠️'} Authentication
                </h2>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Status:</strong>{' '}
                    <span className="text-yellow-600">
                      {results.authentication.status.toUpperCase()}
                    </span>
                  </p>
                  <p>
                    <strong>Message:</strong> {results.authentication.message}
                  </p>
                  {results.authentication.hasToken && (
                    <p>
                      <strong>Token Length:</strong>{' '}
                      {results.authentication.tokenLength} characters
                    </p>
                  )}
                </div>
              </div>

              {/* Endpoints */}
              <div className="border rounded-lg p-6 bg-slate-50">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">
                  🔗 API Endpoints
                </h2>
                <div className="space-y-3">
                  {results.endpoints.map((endpoint: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded border-l-4 ${
                        endpoint.status === 'success'
                          ? 'bg-green-50 border-green-500'
                          : 'bg-red-50 border-red-500'
                      }`}
                    >
                      <p className="font-semibold text-slate-900">
                        {endpoint.status === 'success' ? '✅' : '❌'}{' '}
                        {endpoint.endpoint}
                      </p>
                      <p className="text-sm text-slate-600 mt-1">
                        Status: {endpoint.responseStatus}
                      </p>
                      {endpoint.data && (
                        <p className="text-xs text-slate-500 mt-1">
                          Data: {endpoint.data}
                        </p>
                      )}
                      {endpoint.error && (
                        <p className="text-xs text-red-600 mt-1">
                          Error: {endpoint.error}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h3 className="font-semibold text-blue-900 mb-2">💡 What's Next?</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  {results.backendReachable.status === 'success' ? (
                    <>
                      <li>✅ Backend is running and reachable</li>
                      <li>→ Try registering or logging in</li>
                      <li>
                        → Navigate to different pages to test API calls
                      </li>
                    </>
                  ) : (
                    <>
                      <li>❌ Backend is not reachable</li>
                      <li>→ Start backend: cd crm-backend && npm run start:dev</li>
                      <li>→ Check if port 5000 is in use</li>
                      <li>
                        → Verify NEXT_PUBLIC_API_BASE_URL in frontend/.env.local
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
