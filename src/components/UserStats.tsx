
import React from 'react';
import { FaStar, FaCoins } from 'react-icons/fa';

interface UserStatsProps {
  level: number;
  currentPoints: number;
  pointsToNextLevel: number;
}

const UserStats: React.FC<UserStatsProps> = ({ level, currentPoints, pointsToNextLevel }) => {
  const progressPercentage = (currentPoints / pointsToNextLevel) * 100;

  return (
    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
      <div className="flex items-center gap-1">
        <FaStar className="text-yellow-400" />
        <span>Nível {level}</span>
      </div>
      <div className="flex items-center gap-1">
        <FaCoins className="text-amber-500" />
        <span>{currentPoints} pts</span>
      </div>
      <div className="hidden md:flex items-center gap-2 w-32">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
          <div
            className="bg-blue-500 h-1.5 rounded-full"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <span className="text-xs">{pointsToNextLevel}</span>
      </div>
    </div>
  );
};

export default UserStats;
