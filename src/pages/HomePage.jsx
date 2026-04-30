import {useState} from 'react';
import NavBar from '../components/NavBar';

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(true);
  return (
    <div className="min-h-100">
      <NavBar />
      {isRateLimited && <RateLimitedUI />}
    </div>
  )
}

export default HomePage