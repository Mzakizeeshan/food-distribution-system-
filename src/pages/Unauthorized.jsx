import { Link } from 'react-router-dom';

const Unauthorized = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-app">
      <div className="card text-center p-8">
        <h1 className="text-6xl font-bold text-gray-900 mb-3">403</h1>
        <h2 className="text-2xl font-semibold text-gray-900 mb-3">Unauthorized Access</h2>
        <p className="text-muted mb-6">You don't have permission to access this page.</p>
        <Link
          to="/dashboard"
          className="btn-primary inline-block px-6 py-3 rounded-md font-semibold"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;

