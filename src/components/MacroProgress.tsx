import React from 'react';
import { MacroProgress } from '../types';
import { formatNumber, formatPercentage } from '../utils/calculations';

interface MacroProgressProps {
  title: string;
  progress: MacroProgress;
  unit: string;
  color: string;
}

export const MacroProgressBar: React.FC<MacroProgressProps> = ({
  title,
  progress,
  unit,
  color,
}) => {
  const getColorClass = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500';
      case 'green': return 'bg-green-500';
      case 'orange': return 'bg-orange-500';
      case 'red': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{title}</span>
        <span className="text-sm text-gray-600">
          {formatNumber(progress.current)} / {formatNumber(progress.target)} {unit}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getColorClass(color)}`}
          style={{ width: `${Math.min(progress.percentage, 100)}%` }}
        />
      </div>
      <div className="text-xs text-gray-500 mt-1">
        {formatPercentage(progress.percentage)}% of daily goal
      </div>
    </div>
  );
};

interface MacroSummaryProps {
  currentMacros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  targetMacros: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
}

export const MacroSummary: React.FC<MacroSummaryProps> = ({
  currentMacros,
  targetMacros,
}) => {
  const calorieProgress = {
    current: currentMacros.calories,
    target: targetMacros.calories,
    percentage: targetMacros.calories > 0 ? (currentMacros.calories / targetMacros.calories) * 100 : 0,
  };

  const proteinProgress = {
    current: currentMacros.protein,
    target: targetMacros.protein,
    percentage: targetMacros.protein > 0 ? (currentMacros.protein / targetMacros.protein) * 100 : 0,
  };

  const carbsProgress = {
    current: currentMacros.carbs,
    target: targetMacros.carbs,
    percentage: targetMacros.carbs > 0 ? (currentMacros.carbs / targetMacros.carbs) * 100 : 0,
  };

  const fatProgress = {
    current: currentMacros.fat,
    target: targetMacros.fat,
    percentage: targetMacros.fat > 0 ? (currentMacros.fat / targetMacros.fat) * 100 : 0,
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Daily Progress</h3>
      <MacroProgressBar
        title="Calories"
        progress={calorieProgress}
        unit="kcal"
        color="blue"
      />
      <MacroProgressBar
        title="Protein"
        progress={proteinProgress}
        unit="g"
        color="green"
      />
      <MacroProgressBar
        title="Carbs"
        progress={carbsProgress}
        unit="g"
        color="orange"
      />
      <MacroProgressBar
        title="Fat"
        progress={fatProgress}
        unit="g"
        color="red"
      />
    </div>
  );
};
