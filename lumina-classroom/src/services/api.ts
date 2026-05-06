import { Student } from '../context/AppContext';

export const fetchStudents = async (): Promise<Student[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error('Failed to fetch students');
  }
  const data = await response.json();
  return data.map((user: any) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    username: user.username,
    isOnline: Math.random() > 0.3, // Mock online status
  }));
};
