import { Button } from '@machinemetrics/mm-react-components';
import { useMMAuth } from '@machinemetrics/mm-react-tools';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Unauthorized: React.FC = () => {
  const { logout } = useMMAuth();
  const navigate = useNavigate();

  const reauthenticate = (): void => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex-1 flex items-center justify-center flex-col">
      <h1 className="text-2xl font-bold">Unauthorized</h1>
      <div className="p-10">
        <Button onClick={reauthenticate}>Log In</Button>
      </div>
    </div>
  );
};

export default Unauthorized;
