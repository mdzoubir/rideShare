import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import { Car } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="bg-brand-50 p-6 rounded-full mb-6">
        <Car className="h-16 w-16 text-brand" />
      </div>
      <h1 className="text-6xl font-extrabold text-slate-900 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Page not found</h2>
      <p className="text-slate-600 max-w-md mb-8">
        Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <Link to="/">
        <Button size="lg">Return Home</Button>
      </Link>
    </div>
  );
};

export default NotFound;
