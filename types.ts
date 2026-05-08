export interface User {
  id: string;
  group_id: string;
  name: string;
  meal_status: number; // 0 or 1
  last_updated: string;
}

export interface GroupData {
  groupId: string;
  users: User[];
}

export interface MealHistory {
  group_id: string;
  user_id: string;
  date: string;
  status: number;
}

export type WSMessage = 
  | { type: 'join'; groupId: string; userId: string }
  | { type: 'toggle_meal'; userId: string; groupId: string; status: boolean }
  | { type: 'update'; users: User[]; history: MealHistory[] };
