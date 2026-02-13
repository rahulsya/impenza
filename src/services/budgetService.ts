import { db } from "@/lib/firebase/config";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

export interface MonthlyBudget {
  amount: number;
  month: number;
  year: number;
  updatedAt?: string;
}

export const getMonthlyBudget = async (
  userId: string,
  month: number,
  year: number
): Promise<MonthlyBudget | null> => {
  if (!db) return null;
  const docId = `${year}-${month}`;
  const budgetRef = doc(db, "users", userId, "budgets", docId);
  
  try {
    const docSnap = await getDoc(budgetRef);
    if (docSnap.exists()) {
      return docSnap.data() as MonthlyBudget;
    }
    return null;
  } catch (error) {
    console.error("Error getting monthly budget:", error);
    return null;
  }
};

export const saveMonthlyBudget = async (
  userId: string,
  month: number,
  year: number,
  amount: number
): Promise<boolean> => {
  if (!db) return false;
  const docId = `${year}-${month}`;
  const budgetRef = doc(db, "users", userId, "budgets", docId);
  
  try {
    // Check if document exists using getDoc is one way, or we can just use setDoc with merge: true
    // Using setDoc with merge: true handles both create and update efficiently
    await setDoc(
      budgetRef, 
      {
        month,
        year,
        amount,
        updatedAt: new Date().toISOString()
      }, 
      { merge: true }
    );
    return true;
  } catch (error) {
    console.error("Error saving monthly budget:", error);
    return false;
  }
};
