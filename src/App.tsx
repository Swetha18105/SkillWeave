import { useState } from 'react';
import { Login } from './components/Login';
import { Header } from './components/Header';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { UserType } from './types';

function App() {
  const [userType, setUserType] = useState<UserType>(null);
  const [userName, setUserName] = useState('');

  const handleLogin = (type: UserType, name: string) => {
    setUserType(type);
    setUserName(name);
  };

  const handleLogout = () => {
    setUserType(null);
    setUserName('');
  };

  if (!userType) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header userName={userName} userType={userType} onLogout={handleLogout} />
      {userType === 'student' ? (
        <StudentDashboard userName={userName} />
      ) : (
        <AdminDashboard userName={userName} />
      )}
    </div>
  );
}

export default App;
