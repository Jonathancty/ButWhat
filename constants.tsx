
import React from 'react';
import { Category } from './types';
import { FoodIcon, TransportIcon, EntertainmentIcon, BillsIcon, ShoppingIcon, OtherIcon } from './components/Icons';

type CategoryDetail = {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
};

export const CATEGORY_DETAILS: Record<Category, CategoryDetail> = {
  [Category.Food]: { icon: FoodIcon, color: '#f59e0b' }, // amber-500
  [Category.Transport]: { icon: TransportIcon, color: '#3b82f6' }, // blue-500
  [Category.Entertainment]: { icon: EntertainmentIcon, color: '#ec4899' }, // pink-500
  [Category.Bills]: { icon: BillsIcon, color: '#10b981' }, // emerald-500
  [Category.Shopping]: { icon: ShoppingIcon, color: '#8b5cf6' }, // violet-500
  [Category.Other]: { icon: OtherIcon, color: '#6b7280' }, // gray-500
};
